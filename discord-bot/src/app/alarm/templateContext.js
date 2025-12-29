import { FileTemplateRepository } from "./FileTemplateRepository.js";
import { TemplateService } from "./TemplateService.js";
import { alarmManager } from "./alarmContext.js";

// 永続ストア
const templateRepository = new FileTemplateRepository();

// ユースケース
export const templateService = new TemplateService({
  templateRepository,
  alarmManager,
});
