import { submitAddAlarm } from "../../commands/alarm/add/submitModal.js";

// Template Key
import { submitAddTemplateKey } from "../../commands/template/key/add/submitModal.js";

// Template Item
import { submitAddTemplateItem } from "../../commands/template/item/add/submitModal.js";

export const modalHandlers = {
  // ===== Alarm =====
  "alarm:add:modal": submitAddAlarm,

  // ===== Template =====
  "template:key:add:modal": submitAddTemplateKey,
  "template:item:add:modal": submitAddTemplateItem,
};
