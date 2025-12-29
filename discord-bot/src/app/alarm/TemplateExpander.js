import { Alarm } from "../../domain/alarm/Alarm.js";
import { formatName } from "../../domain/alarm/nameFormatter.js";

/**
 * AlarmTemplate を Alarm 群に展開する
 *
 * @param {import("../../domain/alarm/AlarmTemplate.js").AlarmTemplate} template
 * @param {string} ownerId
 * @returns {Alarm[]}
 */
export function expandTemplate(template, ownerId) {
  if (!template) {
    throw new Error("TemplateExpander: template is required");
  }
  if (!ownerId) {
    throw new Error("TemplateExpander: ownerId is required");
  }

  return template.entries.map((entry, index) => {
    const displayName = formatName(
      template.nameFormat,
      {
        key: template.key,
        name: entry.name,
      }
    );

    return new Alarm({
      id: `${template.id}:${index}`,
      templateId: template.id,
      displayName,
      etTime: entry.etTime,
      notifyOffset: template.notifyOffset,
      repeat: template.repeat,
      ownerId,
    });
  });
}
