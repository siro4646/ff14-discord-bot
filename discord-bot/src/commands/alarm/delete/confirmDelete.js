import { alarmManager } from "../../../app/alarm/alarmContext.js";
import { autoClear } from "../../../discord/utils/autoClear.js";

export async function deleteAlarm(interaction) {
  const [, , alarmId] = interaction.customId.split(":");

  const removed = alarmManager.removeById(alarmId);

  await interaction.update({
    content: removed
      ? "🗑 アラームを削除しました"
      : "⚠️ アラームが見つかりません",
    embeds: [],
    components: [],
  });
  //autoClear(interaction, 3000);
}
