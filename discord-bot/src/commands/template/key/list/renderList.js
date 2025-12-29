import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} from "discord.js";
import { templateService } from "../../../../app/alarm/templateContext.js";

const PAGE_SIZE = 4;
export async function renderTemplateKeyList(interaction, page = 0) {
  const ownerId = interaction.user.id;
  page = Number(page) || 0;

  const keys = await templateService.repo.getKeys(ownerId);

  if (!keys || keys.length === 0) {
    await interaction.reply({
      content: "📭 登録されているキーはありません",
      ephemeral: true,
    });
    return;
  }

  const maxPage = Math.ceil(keys.length / PAGE_SIZE) - 1;
  if (page > maxPage) page = maxPage;
  if (page < 0) page = 0;

  const start = page * PAGE_SIZE;
  const pageKeys = keys.slice(start, start + PAGE_SIZE);

  const components = [];

  for (const k of pageKeys) {
    components.push(
      new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId(`label:key:${k.key}`)
          .setLabel(`■ ${k.key}（Offset:${k.offsetMinutes}分）`)
          .setStyle(ButtonStyle.Secondary)
          .setDisabled(true),

        new ButtonBuilder()
          .setCustomId(`template:key:apply:${k.key}`)
          .setLabel("▶ 適用")
          .setStyle(ButtonStyle.Primary),

        new ButtonBuilder()
          .setCustomId(`template:key:delete:${k.key}:page:${page}`)
          .setLabel("❌ 削除")
          .setStyle(ButtonStyle.Danger),

        new ButtonBuilder()
          .setCustomId(`template:item:list:${k.key}`)
          .setLabel("📄 中身")
          .setStyle(ButtonStyle.Secondary)
      )
    );
  }

  const nav = new ActionRowBuilder();
  if (page > 0) {
    nav.addComponents(
      new ButtonBuilder()
        .setCustomId(`template:key:list:page:${page - 1}`)
        .setLabel("⬅ 前")
        .setStyle(ButtonStyle.Secondary)
    );
  }
  if (page < maxPage) {
    nav.addComponents(
      new ButtonBuilder()
        .setCustomId(`template:key:list:page:${page + 1}`)
        .setLabel("➡ 次")
        .setStyle(ButtonStyle.Secondary)
    );
  }
  if (nav.components.length > 0) {
    components.push(nav);
  }

  const responder = interaction.replied
    ? interaction.update.bind(interaction)
    : interaction.reply.bind(interaction);

  await responder({
    ephemeral: true,
    content: "📘 **テンプレートキー一覧**",
    components,
  });
}
