import {
  ModalBuilder,
  TextInputBuilder,
  ActionRowBuilder,
  TextInputStyle,
} from "discord.js";

export async function showAddTemplateKeyModal(interaction) {
  const modal = new ModalBuilder()
    .setCustomId("template:key:add:modal")
    .setTitle("テンプレートキーを追加");

  modal.addComponents(
    new ActionRowBuilder().addComponents(
      new TextInputBuilder()
        .setCustomId("key")
        .setLabel("キー名")
        .setStyle(TextInputStyle.Short)
        .setRequired(true)
    ),
    new ActionRowBuilder().addComponents(
      new TextInputBuilder()
        .setCustomId("offset")
        .setLabel("何分前に通知するか（省略可）")
        .setStyle(TextInputStyle.Short)
        .setRequired(false)
        .setPlaceholder("0")
    )
  );

  await interaction.showModal(modal);
}
