import { AlarmManager } from "./AlarmManager.js";

/**
 * Bot 全体で共有する AlarmManager
 * 
 * - Scheduler
 * - SlashCommand
 * - Button
 * - Modal
 * 
 * すべてここから参照する
 */
export const alarmManager = new AlarmManager();
