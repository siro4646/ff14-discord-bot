import { getNextRealTimeFromET } from "./etClock.js";

/**
 * 次回トリガー情報を返す
 *
 * @param {import("./Alarm.js").Alarm} alarm
 * @param {Date} baseTime
 * @returns {{ triggerAt: Date, nextBaseTime: Date }}
 */
export function getNextTrigger(alarm, baseTime = new Date()) {
  if (!alarm) {
    throw new Error("nextTrigger: alarm is required");
  }
  if (!(baseTime instanceof Date)) {
    throw new Error("nextTrigger: baseTime must be Date");
  }

  // ET が到達する現実時間（周期の基準）
  const etArrival = getNextRealTimeFromET(alarm.etTime, baseTime);

  // 通知タイミング（offset 分前）
  const triggerAt = new Date(
    etArrival.getTime() - alarm.notifyOffset * 60 * 1000
  );

  return {
    triggerAt,
    nextBaseTime: etArrival,
  };
}
