// src/commands/alarm/definition.js
import { SlashCommandBuilder } from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("alarm")
  .setDescription("アラーム操作（GUI）");
