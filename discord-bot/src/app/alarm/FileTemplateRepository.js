import fs from "fs/promises";
import path from "path";
import { TemplateRepository } from "./TemplateRepository.js";
import { resolveTemplatePath } from "./templatePath.js";

export class FileTemplateRepository extends TemplateRepository {
  async #load(ownerKey) {
    const file = resolveTemplatePath(ownerKey);
    try {
      return JSON.parse(await fs.readFile(file, "utf-8"));
    } catch {
      return { version: 2, keys: [], items: [] };
    }
  }

  async #save(ownerKey, data) {
    const file = resolveTemplatePath(ownerKey);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, JSON.stringify(data, null, 2));
  }

  async getKeys(ownerKey) {
    const data = await this.#load(ownerKey);
    return data.keys;
  }

  async getKey(ownerKey, key) {
    const data = await this.#load(ownerKey);
    return data.keys.find(k => k.key === key) ?? null;
  }

  async saveKey(ownerKey, templateKey) {
    const data = await this.#load(ownerKey);
    const idx = data.keys.findIndex(k => k.key === templateKey.key);
    if (idx >= 0) {
      data.keys[idx] = templateKey;
    } else {
      data.keys.push(templateKey);
    }
    await this.#save(ownerKey, data);
  }

  async deleteKey(ownerKey, key) {
    const data = await this.#load(ownerKey);
    data.keys = data.keys.filter(k => k.key !== key);
    data.items = data.items.filter(i => i.templateKey !== key);
    await this.#save(ownerKey, data);
  }

async getItemsByKey(ownerKey, key) {
  const data = await this.#load(ownerKey);
  if (!key) return [];
  return data.items.filter(i => i.templateKey === key);
}


  async addItem(ownerKey, item) {
    const data = await this.#load(ownerKey);
    data.items.push(item);
    await this.#save(ownerKey, data);
  }

  async deleteItem(ownerKey, itemId) {
    const data = await this.#load(ownerKey);
    data.items = data.items.filter(i => i.id !== itemId);
    await this.#save(ownerKey, data);
  }
}
