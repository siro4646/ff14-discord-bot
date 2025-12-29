/**
 * 一定時間後に メッセージを「空にする」
 *
 * @param {Interaction} target - 対象の Interaction または Message
 * @param {number} ms - 何ミリ秒後に消すか（default: 5000）
 */
// src/discord/utils/autoClear.js
export function autoClear(target, ms = 5000) {
  setTimeout(async () => {
    try {
      // Message の場合（followUp）
      if (target?.delete) {
        await target.delete();
        return;
      }

      // Interaction の場合（reply）
      if (target?.editReply) {
        await target.editReply({
          content: " ",
          embeds: [],
          components: [],
        });
      }
    } catch {
      // 無視
    }
  }, ms);
}



