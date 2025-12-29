/**
 * Alarm Add / Template の途中入力を一時保存する
 * key = interaction.user.id
 */
const store = new Map();

export function saveDraft(userId, draft) {
  store.set(userId, draft);
}

export function getDraft(userId) {
  return store.get(userId);
}

export function clearDraft(userId) {
  store.delete(userId);
}
