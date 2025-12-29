import {
  ModalBuilder,
  TextInputBuilder,
  ActionRowBuilder,
  TextInputStyle,
} from "discord.js";

export async function showAddTemplateItemModal(interaction, key) {
  const modal = new ModalBuilder()
    .setCustomId(`template:item:add:modal:${key}`)
    .setTitle(`「${key}」にアラームを追加`);

  modal.addComponents(
    new ActionRowBuilder().addComponents(
      new TextInputBuilder()
        .setCustomId("name")
        .setLabel("アラーム名")
        .setStyle(TextInputStyle.Short)
        .setRequired(true)
    ),

    new ActionRowBuilder().addComponents(
      new TextInputBuilder()
        .setCustomId("etTime")
        .setLabel("ET 時刻 (HH:mm)")
        .setStyle(TextInputStyle.Short)
        .setRequired(true)
    ),

    new ActionRowBuilder().addComponents(
      new TextInputBuilder()
        .setCustomId("repeat")
        .setLabel("Repeat? (yes / no)")
        .setStyle(TextInputStyle.Short)
        .setRequired(false)
        .setPlaceholder("yes")
    )
  );

  await interaction.showModal(modal);
}
