import { ET } from "eorzea-utils";

export function getCurrentET(date = new Date()) {
  const et = new ET(date);
  return {
    hours: et.getHours(),
    minutes: et.getMinutes(),
  };
}

/**
 * 指定した ET 時刻が次に来る現実時刻を返す
 * @param {string} etTime "14:00"
 * @param {Date} now
 * @returns {Date}
 */
export function getNextRealTimeFromET(etTime, now = new Date()) {
  const [targetHour, targetMinute] = etTime.split(":").map(Number);

  const currentET = new ET(now);
  const currentTotalMinutes =
    currentET.getHours() * 60 + currentET.getMinutes();

  const targetTotalMinutes =
    targetHour * 60 + targetMinute;

  let diffMinutes = targetTotalMinutes - currentTotalMinutes;
  if (diffMinutes <= 0) {
    diffMinutes += 24 * 60;
  }

  // ET 1分 = 現実時間 70 / 1440 分
  const realMinutes = diffMinutes * (70 / (24 * 60));

  return new Date(now.getTime() + realMinutes * 60 * 1000);
}
