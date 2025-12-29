import { renderTemplateItemList } from "./renderList.js";

export async function showTemplateItemList(interaction, key, page = 0) {
  await renderTemplateItemList(interaction, key, page);
}
