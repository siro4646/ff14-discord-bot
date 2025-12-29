import { templateService } from "../../../../app/alarm/templateContext.js";

export async function submitAddTemplateItem(interaction) {
  const ownerId = interaction.user.id;

  const [, , , , key] = interaction.customId.split(":");

  const name = interaction.fields.getTextInputValue("name");
  const etTime = interaction.fields.getTextInputValue("etTime");
  const repeatRaw = interaction.fields.getTextInputValue("repeat");

  const repeat =
    !repeatRaw || repeatRaw.toLowerCase() === "yes";

  await templateService.addItem(ownerId, key, name, etTime, repeat);

  await interaction.reply({
    content: `✅ **${key}：${name}** を追加しました`,
    ephemeral: true,
  });
}
