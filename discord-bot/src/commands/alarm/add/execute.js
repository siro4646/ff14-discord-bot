import { Alarm } from "../../../domain/alarm/Alarm.js";
import { alarmManager } from "../../../app/alarm/alarmContext.js";

export async function execute(interaction) {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName !== "alarm") return;
  if (interaction.options.getSubcommand() !== "add") return;

  const name = interaction.options.getString("name", true);
  const etTime = interaction.options.getString("et_time", true);
  const repeat =
    interaction.options.getBoolean("repeat") ?? false;
  const offset =
    interaction.options.getInteger("offset") ?? 0;

  // 最低限の入力チェック
  if (!/^\d{2}:\d{2}$/.test(etTime)) {
    await interaction.reply({
      content: "❌ ET 時刻は HH:mm 形式で指定してね",
      ephemeral: true,
    });
    return;
  }

  const alarm = new Alarm({
    id: crypto.randomUUID(),
    displayName: name,
    etTime,
    notifyOffset: offset,
    repeat,
    ownerId: interaction.user.id,
  });

  alarmManager.addAlarm(alarm, new Date());

  await interaction.reply({
    content:
      `⏰ **アラームを追加しました**\n` +
      `**名前**: ${name}\n` +
      `**ET**: ${etTime}\n` +
      `**Repeat**: ${repeat ? "Yes" : "No"}\n` +
      `**Offset**: ${offset} 分前`,
    ephemeral: true,
  });
}
