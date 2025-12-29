// src/commands/alarm/definition.js
import { SlashCommandBuilder } from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("alarm")
  .setDescription("アラーム操作")
  .addSubcommand(sub =>
    sub
      .setName("add")
      .setDescription("アラームを追加")
      .addStringOption(opt =>
        opt.setName("name").setRequired(true)
      )
      .addStringOption(opt =>
        opt.setName("et_time").setRequired(true)
      )
      .addBooleanOption(opt =>
        opt.setName("repeat")
      )
      .addIntegerOption(opt =>
        opt.setName("offset")
      )
  )
  .addSubcommand(sub =>
    sub
      .setName("list")
      .setDescription("アラーム一覧")
  );
