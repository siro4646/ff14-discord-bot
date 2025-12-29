import { getNextTrigger } from "../../domain/alarm/nextTrigger.js";

/**
 * Alarm の実行状態を表す Runtime
 */
export class AlarmRuntime {
  /**
   * @param {Object} params
   * @param {import("../../domain/alarm/Alarm.js").Alarm} params.alarm
   * @param {Date} params.baseTime
   */
  constructor({ alarm, baseTime }) {
    if (!alarm) {
      throw new Error("AlarmRuntime: alarm is required");
    }
    if (!(baseTime instanceof Date)) {
      throw new Error("AlarmRuntime: baseTime must be Date");
    }

    this.alarm = alarm;

    const { triggerAt, nextBaseTime } =
      getNextTrigger(alarm, baseTime);

    this.triggerAt = triggerAt;
    this.baseTime = nextBaseTime;
  }

  /**
   * 今が発火タイミングか
   * @param {Date} now
   * @returns {boolean}
   */
  isDue(now = new Date()) {
    return now.getTime() >= this.triggerAt.getTime();
  }

  /**
   * 発火後に次の状態へ進める
   * repeat=false の場合は null を返す
   *
   * @returns {AlarmRuntime|null}
   */
  next() {
    if (!this.alarm.repeat) {
      return null;
    }

    return new AlarmRuntime({
      alarm: this.alarm,
      baseTime: this.baseTime,
    });
  }
}
