// src/discord/routes/chatCommands.js
import { alarmRootHandler } from "../../commands/alarm/gui.js";
import { templateRootHandler } from "../../commands/template/gui.js";


export const chatCommandHandlers = {
  alarm: alarmRootHandler,
  template: templateRootHandler,
};

