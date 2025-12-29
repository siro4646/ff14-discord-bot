export class ET {
  static MILLISECONDS_PER_SECOND = 1000;
  static MINUTES_PER_HOUR = 60;
  static HOURS_PER_DATE = 24;

  static A_MINUTE_TO_MILLISECONDS =
    ET.MILLISECONDS_PER_SECOND * 60;

  static MILLISECONDS_PER_HOUR =
    ET.A_MINUTE_TO_MILLISECONDS * ET.MINUTES_PER_HOUR;

  static EORZEA_DAY_PER_REAL_DAY = (24 * 60) / 70.0;

  constructor(date = new Date()) {
    const unixTimeMs = date.getTime();
    this.totalTimesSinceBirth =
      unixTimeMs * ET.EORZEA_DAY_PER_REAL_DAY;
  }

  getHours() {
    return Math.floor(
      (this.totalTimesSinceBirth / ET.MILLISECONDS_PER_HOUR) %
        ET.HOURS_PER_DATE
    );
  }

  getMinutes() {
    return Math.floor(
      (this.totalTimesSinceBirth / ET.A_MINUTE_TO_MILLISECONDS) %
        ET.MINUTES_PER_HOUR
    );
  }

  getSeconds() {
    return Math.floor(
      (this.totalTimesSinceBirth / ET.MILLISECONDS_PER_SECOND) % 60
    );
  }

  // =========================
  // 指定日時（JSTなど）から ET を作る
  // =========================
  static fromDate(date) {
    return new ET(date);
  }

  // =========================
  // YYYY/MM/DD HH:mm (JST想定) から ET
  // =========================
  static fromJSTString(jstString) {
    // 例: "2025-12-28 22:05"
    const iso = jstString.replace(" ", "T") + ":00+09:00";
    return new ET(new Date(iso));
  }

  toString() {
    return (
      String(this.getHours()).padStart(2, "0") +
      ":" +
      String(this.getMinutes()).padStart(2, "0") +
      ":" +
      String(this.getSeconds()).padStart(2, "0")
    );
  }
}
