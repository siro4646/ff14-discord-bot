// src/domain/alarm/Alarm.js
export class Alarm {
  /**
   * @param {Object} params
   * @param {string} params.id
   * @param {string} params.displayName   例: "ダークマタークラスター:1"
   * @param {string} params.etTime
   * @param {number} params.notifyOffset
   * @param {boolean} params.repeat
   * @param {string} params.ownerId
   * @param {string} [params.templateId]
   */
  constructor({
    id,
    displayName,
    etTime,
    notifyOffset = 0,
    repeat = false,
    ownerId,
    templateId,
  }) {
    if (!id) throw new Error("Alarm: id is required");
    if (!displayName) throw new Error("Alarm: displayName is required");
    if (!etTime) throw new Error("Alarm: etTime is required");
    if (!ownerId) throw new Error("Alarm: ownerId is required");

    this.id = id;
    this.displayName = displayName;
    this.etTime = etTime;
    this.notifyOffset = notifyOffset;
    this.repeat = repeat;
    this.ownerId = ownerId;
    this.templateId = templateId;
  }
}
