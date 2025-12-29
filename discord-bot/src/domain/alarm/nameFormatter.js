/**
 * AlarmTemplate の nameFormat を展開して表示名を生成する
 *
 * 例:
 *  format("{key}:{name}", { key: "ダークマタークラスター", name: "1" })
 *  => "ダークマタークラスター:1"
 *
 * @param {string} format
 * @param {Object} values
 * @returns {string}
 */
export function formatName(format, values) {
  if (!format) {
    throw new Error("nameFormatter: format is required");
  }

  return format.replace(/\{(\w+)\}/g, (_, key) => {
    if (values[key] === undefined) {
      throw new Error(`nameFormatter: missing value for "${key}"`);
    }
    return String(values[key]);
  });
}
