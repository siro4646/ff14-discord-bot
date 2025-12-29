import { Alarm } from "./Alarm.js";
import { randomUUID } from "crypto";

/**
 * Template を Alarm 配列に展開する
 */
export function expandTemplate(
  template,
  {
    ownerId,
    baseTime = new Date(),
  }
) {
  if (!ownerId) {
    throw new Error("ownerId is required to expand template");
  }

  const { id: templateId, entries, repeat, offsetMinutes } = template;

  return entries.map(entry => {
    return new Alarm({
      id: `alarm_${randomUUID()}`,
      displayName: entry.name,
      etTime: entry.et,
      ownerId,
      repeat,
      offsetMinutes,
      templateId,
      baseTime,
    });
  });
}
