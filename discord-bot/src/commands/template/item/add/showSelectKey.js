import {
  ActionRowBuilder,
  StringSelectMenuBuilder,
} from "discord.js";
import { templateService } from "../../../../app/alarm/templateContext.js";

export async function showSelectTemplateKey(interaction) {
  const ownerId = interaction.user.id;
  const keys = await templateService.repo.getKeys(ownerId);

  if (!keys || keys.length === 0) {
    await interaction.reply({
      content: "❌ 先にテンプレートキーを作成してください",
      ephemeral: true,
    });
    return;
  }

  const select = new StringSelectMenuBuilder()
    .setCustomId("template:item:add:selectKey")
    .setPlaceholder("キーを選択")
    .addOptions(
      keys.map(k => ({
        label: k.key,
        value: k.key,
      }))
    );

  await interaction.reply({
    ephemeral: true,
    content: "📘 アラームを追加するキーを選択してください",
    components: [new ActionRowBuilder().addComponents(select)],
  });
}
