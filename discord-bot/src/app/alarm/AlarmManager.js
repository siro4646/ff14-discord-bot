import { AlarmRuntime } from "./AlarmRuntime.js";

/**
 * AlarmRuntime を管理するクラス
 */
export class AlarmManager {
  constructor() {
    /** @type {AlarmRuntime[]} */
    this.runtimes = [];
  }

  /**
   * Runtime を直接追加（テスト・内部用）
   * @param {AlarmRuntime} runtime
   */
  addRuntime(runtime) {
    if (!(runtime instanceof AlarmRuntime)) {
      throw new Error("AlarmManager: runtime must be AlarmRuntime");
    }
    this.runtimes.push(runtime);
  }

  /**
   * Alarm から Runtime を生成して追加
   * @param {import("../../domain/alarm/Alarm.js").Alarm} alarm
   * @param {Date} baseTime
   */
  addAlarm(alarm, baseTime = new Date()) {
    const runtime = new AlarmRuntime({ alarm, baseTime });
    this.addRuntime(runtime);
  }

  /**
   * 現在時刻で tick
   * 発火した Runtime を処理して更新する
   *
   * @param {Date} now
   * @returns {AlarmRuntime[]} 発火した Runtime（通知用）
   */
  tick(now = new Date()) {
    const fired = [];
    const nextRuntimes = [];

    for (const runtime of this.runtimes) {
      if (runtime.isDue(now)) {
        fired.push(runtime);

        const next = runtime.next();
        if (next) {
          nextRuntimes.push(next);
        }
      } else {
        nextRuntimes.push(runtime);
      }
    }

    this.runtimes = nextRuntimes;
    return fired;
  }

  removeById(alarmId) {
  const before = this.runtimes.length;
  this.runtimes = this.runtimes.filter(
    (rt) => rt.alarm.id !== alarmId
  );
  return before !== this.runtimes.length;
}



  /**
   * 現在登録されている Runtime を取得
   */
  list() {
    return [...this.runtimes];
  }

  /**
   * 全クリア
   */
  clear() {
    this.runtimes = [];
  }
}
