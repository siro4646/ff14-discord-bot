// src/commands/alarm/execute.js
import { alarmRootHandler } from "./gui.js";

export async function execute(interaction) {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName !== "alarm") return;

  // GUI 入口に委譲
  await alarmRootHandler(interaction);
}
