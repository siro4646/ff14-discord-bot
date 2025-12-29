import { randomUUID } from "crypto";
import { Alarm } from "../../domain/alarm/Alarm.js";

export class TemplateService {
  constructor({ templateRepository, alarmManager }) {
    this.repo = templateRepository;
    this.alarmManager = alarmManager;
  }

  // ========================
  // 🔑 キー操作
  // ========================

  async registerKey(ownerId, key, offsetMinutes) {
    if (!key) throw new Error("key is required");

    await this.repo.saveKey(ownerId, {
      key,
      offsetMinutes: offsetMinutes ?? 0,
    });
  }

  async deleteKey(ownerId, key) {
    await this.repo.deleteKey(ownerId, key);
  }

  // ========================
  // 📄 アイテム操作
  // ========================

  async addItem(ownerId, key, name, etTime, repeat) {
    if (!key) throw new Error("template key is required");
    if (!name) throw new Error("alarm name is required");
    if (!/^\d{2}:\d{2}$/.test(etTime)) {
      throw new Error("etTime must be HH:mm");
    }

    const templateKey = await this.repo.getKey(ownerId, key);
    if (!templateKey) {
      throw new Error(`template key not found: ${key}`);
    }

    await this.repo.addItem(ownerId, {
      id: `item_${randomUUID()}`,
      templateKey: key,
      name,
      etTime,
      repeat: !!repeat,
    });
  }

  // ========================
  // ▶ 一括適用
  // ========================

  async applyByKey(ownerId, key) {
    const templateKey = await this.repo.getKey(ownerId, key);
    if (!templateKey) {
      throw new Error(`template key not found: ${key}`);
    }

    const items = await this.repo.getItemsByKey(ownerId, key);

const alarms = items.map(item => {
  return new Alarm({
    id: `alarm_${randomUUID()}`,
    displayName: `${key}：${item.name}`,
    etTime: item.etTime,
    notifyOffset: templateKey.offsetMinutes,
    repeat: item.repeat,
    ownerId,
    templateKey: key,
  });
});

 const baseTime = new Date();
    for (const alarm of alarms) {
  this.alarmManager.addAlarm(alarm, baseTime);
}

    return alarms;
  }

  // ========================
  // 📋 一覧用
  // ========================
async getAll(ownerId) {
  const keys = await this.repo.getKeys(ownerId);

  const result = [];

  for (const k of keys) {
    const items = await this.repo.getItemsByKey(ownerId, k.key);
    result.push({
      key: k.key,
      offsetMinutes: k.offsetMinutes,
      items,
    });
  }

  return result;
}
}
