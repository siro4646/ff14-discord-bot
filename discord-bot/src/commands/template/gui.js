import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} from "discord.js";

export async function templateRootHandler(interaction) {
  await interaction.reply({
    ephemeral: true,
    content: "📘 テンプレート管理",
    components: [
      new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId("template:key:add")
          .setLabel("➕ キーを追加")
          .setStyle(ButtonStyle.Primary),

        new ButtonBuilder()
          .setCustomId("template:item:add")
          .setLabel("➕ キーにアラームを追加")
          .setStyle(ButtonStyle.Primary)
      ),
      new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId("template:key:list")
          .setLabel("📋 キー一覧")
          .setStyle(ButtonStyle.Secondary)
      ),
    ],
  });
}
