export class EtMessage {
  /**
   * @param {string} etString HH:mm:ss 形式
   */
  constructor(etString) {
    this.et = etString;
    this.createdAt = Date.now();
  }
}
