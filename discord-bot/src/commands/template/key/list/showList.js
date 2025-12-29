import { renderTemplateKeyList } from "./renderList.js";

export async function showTemplateKeyList(interaction, page = 0) {
  await renderTemplateKeyList(interaction, page);
}
