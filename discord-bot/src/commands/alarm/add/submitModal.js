import { saveDraft } from "../../../app/alarm/draft/DraftStore.js";

export async function submitAddAlarm(interaction) {
  const name = interaction.fields.getTextInputValue("name");
  const etTime = interaction.fields.getTextInputValue("et_time");
  const offsetMinutes =
    Number(interaction.fields.getTextInputValue("offset")) || 0;

  // 入力チェック
  if (!/^\d{2}:\d{2}$/.test(etTime)) {
    await interaction.reply({
      content: "❌ ET 時刻は HH:mm 形式で入力してね",
      ephemeral: true,
    });
    return;
  }

  // ★ 新 Draft 形式で保存
  saveDraft(interaction.user.id, {
    type: "add",
    entries: [
      {
        et: etTime,
        name,
      },
    ],
    repeat: null, // この時点では未確定
    offsetMinutes,
  });

  // repeat 確認へ
  await interaction.reply({
    content:
      `このアラームをどうしますか？\n\n` +
      `**${name}** / ET ${etTime}`,
    components: [
      {
        type: 1,
        components: [
          {
            type: 2,
            style: 1,
            label: "🔁 Repeat",
            custom_id: "alarm:add:repeat",
          },
          {
            type: 2,
            style: 2,
            label: "1回だけ",
            custom_id: "alarm:add:once",
          },
        ],
      },
    ],
    ephemeral: true,
  });
}
