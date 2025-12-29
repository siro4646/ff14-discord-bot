import { Alarm } from "../../../domain/alarm/Alarm.js";
import {
  getDraft,
  clearDraft,
} from "../../../app/alarm/draft/DraftStore.js";
import { alarmManager } from "../../../app/alarm/alarmContext.js";
import { autoClear } from "../../../discord/utils/autoClear.js";

export async function confirmAddAlarm(interaction, repeat) {
  const userId = interaction.user.id;
  const draft = getDraft(userId);

  if (!draft || draft.type !== "add") {
    await interaction.reply({
      content: "⚠️ アラーム情報が見つかりません。最初からやり直してね。",
      ephemeral: true,
    });
    return;
  }

  // repeat をここで確定
  draft.repeat = repeat;

  const alarms = draft.entries.map(entry => {
    return new Alarm({
      id: crypto.randomUUID(),
      displayName: entry.name,
      etTime: entry.et,
      notifyOffset: draft.offsetMinutes,
      repeat: draft.repeat,
      ownerId: userId,
    });
  });

  alarmManager.registerAll(alarms, new Date());
  clearDraft(userId);

  await interaction.update({
    content:
      `⏰ アラームを登録しました\n` +
      draft.entries
        .map(e => `**${e.name}** / ET ${e.et}`)
        .join("\n") +
      `\nRepeat: ${repeat ? "Yes" : "No"}`,
    components: [],
  });

  autoClear(interaction);
}
