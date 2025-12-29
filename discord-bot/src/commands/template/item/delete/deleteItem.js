import { templateService } from "../../../../app/alarm/templateContext.js";
import { renderTemplateItemList } from "../list/renderList.js";

const PAGE_SIZE = 4;

export async function deleteTemplateItem(interaction, itemId, key, page = 0) {
  const ownerId = interaction.user.id;

  await templateService.repo.deleteItem(ownerId, itemId);

  // 削除後の item 一覧を取得
  const items = await templateService.repo.getItemsByKey(ownerId, key);

  // page を clamp
  const maxPage = Math.max(
    0,
    Math.ceil(items.length / PAGE_SIZE) - 1
  );

  if (page > maxPage) {
    page = maxPage;
  }

  // 同ページ再描画
  await renderTemplateItemList(interaction, key, page);
}
