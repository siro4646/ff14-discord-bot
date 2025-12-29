// src/domain/alarm/TemplateEntry.js
export class TemplateEntry {
  /**
   * @param {Object} params
   * @param {string} params.name     表示用サフィックス（例: "1"）
   * @param {string} params.etTime   ET 時刻（例: "14:00"）
   */
  constructor({ name, etTime }) {
    if (!name) throw new Error("TemplateEntry: name is required");
    if (!etTime) throw new Error("TemplateEntry: etTime is required");

    this.name = name;
    this.etTime = etTime;
  }
}
