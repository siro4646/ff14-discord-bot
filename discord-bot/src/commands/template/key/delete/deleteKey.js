import { templateService } from "../../../../app/alarm/templateContext.js";
import { renderTemplateKeyList } from "../list/renderList.js";

export async function deleteTemplateKey(interaction, key, page = 0) {
  const ownerId = interaction.user.id;

  await templateService.deleteKey(ownerId, key);

  // 削除後のキー一覧を取得
  const keys = await templateService.repo.getKeys(ownerId);

  // page が範囲外になったら 1つ戻す
  const PAGE_SIZE = 4;
  const maxPage = Math.max(
    0,
    Math.ceil(keys.length / PAGE_SIZE) - 1
  );

  if (page > maxPage) {
    page = maxPage;
  }

  // 同じ interaction で再描画
  await renderTemplateKeyList(interaction, page);
}
