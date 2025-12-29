import { showAddTemplateItemModal } from "./showModal.js";

export async function submitSelectTemplateKey(interaction) {
  const key = interaction.values[0];

  // key を customId に埋め込む
  await showAddTemplateItemModal(interaction, key);
}
