/**
 * この型を「増やすとき」のルール

 * Discord API の機能追加が必要になったら

 * DiscordPayload に1プロパティ足す

 * notifier は変更しない

 * 機能追加（ET / Alarm / Weather）では

 * Builder を増やすだけ
 *
 * @typedef {Object} DiscordPayload
 *
 * @property {string} [content]
 *   通常のテキストメッセージ
 *
 * @property {import("discord.js").EmbedBuilder[]} [embeds]
 *   Discord Embed 配列
 *
 * @property {import("discord.js").ActionRowBuilder[]} [components]
 *   ボタン・セレクトメニューなど
 *
 * @property {boolean} [ephemeral]
 *   interaction.reply 用（true の場合は実行者のみに表示）
 *
 * @property {Array} [files]
 *   添付ファイル（将来必要になったら具体化）
 */
export {};
