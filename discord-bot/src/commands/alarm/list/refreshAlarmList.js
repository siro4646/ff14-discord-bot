import { buildAlarmListPayload } from "./renderAlarmList.js";

export async function refreshAlarmList(interaction) {
  const payload = buildAlarmListPayload();

  await interaction.update({
    ...payload,
  });
}
