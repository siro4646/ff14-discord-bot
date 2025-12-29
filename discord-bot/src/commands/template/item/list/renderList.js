import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} from "discord.js";
import { templateService } from "../../../../app/alarm/templateContext.js";

const PAGE_SIZE = 4;

export async function renderTemplateItemList(interaction, key, page = 0) {
  const ownerId = interaction.user.id;

  // 🔑 念のため数値化
  page = Number(page) || 0;

  const items = await templateService.repo.getItemsByKey(ownerId, key);

  // ET 昇順（HH:mm を分にして比較）
items.sort((a, b) => {
  const toMin = (t) => {
    const [hh, mm] = t.split(":").map(Number);
    return hh * 60 + mm;
  };

  const diff = toMin(a.etTime) - toMin(b.etTime);
  if (diff !== 0) return diff;

  // 同じETなら名前で安定化（任意）
  return (a.name || "").localeCompare(b.name || "","ja");
});


  // 本当に空のときだけ
  if (!items || items.length === 0) {
    await interaction.update({
      content: `📄 **${key}** に登録されているアラームはありません`,
      components: [],
    });
    return;
  }

  // 🔑 page 範囲を矯正
  const maxPage = Math.ceil(items.length / PAGE_SIZE) - 1;
  if (page > maxPage) page = maxPage;
  if (page < 0) page = 0;

  const start = page * PAGE_SIZE;
  const pageItems = items.slice(start, start + PAGE_SIZE);

  const components = [];

  for (const item of pageItems) {
    components.push(
      new ActionRowBuilder().addComponents(
        // 表示専用ラベル（必ず一意）
        new ButtonBuilder()
          .setCustomId(`label:item:${item.id}`)
          .setLabel(
            `■ ${item.name} | ET ${item.etTime} | ${
              item.repeat ? "Repeat" : "Once"
            }`
          )
          .setStyle(ButtonStyle.Secondary)
          .setDisabled(true),

        new ButtonBuilder()
          .setCustomId(`template:item:delete:${item.id}:key:${key}:page:${page}`)
          .setLabel("❌ 削除")
          .setStyle(ButtonStyle.Danger)
      )
    );
  }

  // ページング
  const nav = new ActionRowBuilder();

  if (page > 0) {
    nav.addComponents(
      new ButtonBuilder()
        .setCustomId(`template:item:list:${key}:page:${page - 1}`)
        .setLabel("⬅ 前")
        .setStyle(ButtonStyle.Secondary)
    );
  }

  if (page < maxPage) {
    nav.addComponents(
      new ButtonBuilder()
        .setCustomId(`template:item:list:${key}:page:${page + 1}`)
        .setLabel("➡ 次")
        .setStyle(ButtonStyle.Secondary)
    );
  }

  // ActionRow は最大5行なので保険
  if (nav.components.length > 0 && components.length < 5) {
    components.push(nav);
  }

  await interaction.update({
    content: `📄 **${key}** のアラーム一覧（${page + 1} / ${maxPage + 1}）`,
    components,
  });
}
