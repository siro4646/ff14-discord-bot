import { templateService } from "../../../../app/alarm/templateContext.js";

export async function applyTemplate(interaction, key) {
  const ownerId = interaction.user.id;

  const alarms = await templateService.applyByKey(ownerId, key);

  await interaction.update({
    content: `⏰ **${key}** を適用しました（${alarms.length}件）`,
    components: [],
  });
}
