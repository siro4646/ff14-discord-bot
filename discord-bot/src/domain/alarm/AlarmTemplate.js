// src/domain/alarm/AlarmTemplate.js
import { TemplateEntry } from "./TemplateEntry.js";

export class AlarmTemplate {
  /**
   * @param {Object} params
   * @param {string} params.id
   * @param {string} params.key
   * @param {boolean} params.repeat
   * @param {number} params.notifyOffset
   * @param {string} params.nameFormat   例: "{key}:{name}"
   * @param {TemplateEntry[]} params.entries
   */
  constructor({
    id,
    key,
    repeat = false,
    notifyOffset = 0,
    nameFormat = "{key}:{name}",
    entries = [],
  }) {
    if (!id) throw new Error("AlarmTemplate: id is required");
    if (!key) throw new Error("AlarmTemplate: key is required");

    this.id = id;
    this.key = key;
    this.repeat = repeat;
    this.notifyOffset = notifyOffset;
    this.nameFormat = nameFormat;

    this.entries = entries.map((entry) =>
      entry instanceof TemplateEntry ? entry : new TemplateEntry(entry)
    );
  }
}
