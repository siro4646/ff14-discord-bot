import { SlashCommandBuilder } from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("template")
  .setDescription("テンプレート管理（GUI）");
