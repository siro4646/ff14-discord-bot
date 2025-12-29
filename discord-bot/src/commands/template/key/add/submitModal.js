import { templateService } from "../../../../app/alarm/templateContext.js";

export async function submitAddTemplateKey(interaction) {
  const ownerId = interaction.user.id;
  const key = interaction.fields.getTextInputValue("key");
  const offsetRaw = interaction.fields.getTextInputValue("offset");
  const offsetMinutes = Number(offsetRaw) || 0;

  if (!key) {
    await interaction.reply({
      content: "❌ キー名は必須です",
      ephemeral: true,
    });
    return;
  }

  await templateService.registerKey(ownerId, key, offsetMinutes);

  await interaction.reply({
    content: `✅ キー **${key}** を登録しました（Offset: ${offsetMinutes}分）`,
    ephemeral: true,
  });
}
