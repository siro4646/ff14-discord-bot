import { buildAlarmListPayload } from "./renderAlarmList.js";

export async function showAlarmList(interaction) {
  const payload = buildAlarmListPayload();

  await interaction.reply({
    ...payload,
    flags: 64, // Ephemeral
  });
}
