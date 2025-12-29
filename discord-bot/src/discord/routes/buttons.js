import { showAddAlarmModal } from "../../commands/alarm/add/showModal.js";
import { confirmAddAlarm } from "../../commands/alarm/add/confirmRepeat.js";
import { showAlarmList } from "../../commands/alarm/list/showList.js";
import { deleteAlarm } from "../../commands/alarm/delete/confirmDelete.js";
import { refreshAlarmList } from "../../commands/alarm/list/refreshAlarmList.js";

// ===== Template: Key =====
import { showAddTemplateKeyModal } from "../../commands/template/key/add/showModal.js";
import { submitAddTemplateKey } from "../../commands/template/key/add/submitModal.js";
import { showTemplateKeyList } from "../../commands/template/key/list/showList.js";
import { applyTemplate } from "../../commands/template/key/apply/applyTemplate.js";
import { deleteTemplateKey } from "../../commands/template/key/delete/deleteKey.js";

// ===== Template: Item =====
import { showSelectTemplateKey } from "../../commands/template/item/add/showSelectKey.js";
import { submitAddTemplateItem } from "../../commands/template/item/add/submitModal.js";
import { showTemplateItemList } from "../../commands/template/item/list/showList.js";
import { deleteTemplateItem } from "../../commands/template/item/delete/deleteItem.js";

export const buttonHandlers = {
  // ===== Alarm =====
  "alarm:add": showAddAlarmModal,
  "alarm:add:repeat": (i) => confirmAddAlarm(i, true),
  "alarm:add:once": (i) => confirmAddAlarm(i, false),
  "alarm:list": showAlarmList,
  "alarm:list:refresh": refreshAlarmList,
  "alarm:delete": deleteAlarm,

  // ===== Template Key =====
  "template:key:add": showAddTemplateKeyModal,
  "template:key:list": showTemplateKeyList,

  // ===== Template Item =====
  "template:item:add": showSelectTemplateKey,
  // ===== 正規表現が必要なもの =====
};

// 👇 RegExp 系（interactionRouter が対応している前提）
export const regexButtonHandlers = [
  {
    id: /^template:key:apply:(.+)$/,
    execute: (i, [, key]) => applyTemplate(i, key),
  },
  {
    id: /^template:key:delete:(.+):page:(\d+)$/,
  execute: (i, [, key, page]) =>
    deleteTemplateKey(i, key, Number(page)),
    },
  {
  id: /^template:key:list:page:(\d+)$/,
  execute: (i, [, page]) => showTemplateKeyList(i, Number(page)),
},
 {
    id: /^template:item:list:(.+):page:(\d+)$/,
    execute: (i, [, key, page]) =>
      showTemplateItemList(i, key, Number(page)),
  },
  {
    id: /^template:item:list:(.+)$/,
    execute: (i, [, key]) => showTemplateItemList(i, key, 0),
  },

  {
     id: /^template:item:delete:(.+):key:(.+):page:(\d+)$/,
  execute: (i, [, itemId, key, page]) =>
    deleteTemplateItem(i, itemId, key, Number(page)),
  },
];
