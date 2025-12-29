// src/discord/routes/selectMenus.js
import { submitSelectTemplateKey } from "../../commands/template/item/add/submitSelectKey.js";

export const selectMenuHandlers = {
  "template:item:add:selectKey": submitSelectTemplateKey,
};
