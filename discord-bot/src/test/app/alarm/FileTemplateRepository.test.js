import fs from "fs/promises";
import { FileTemplateRepository } from "../../../app/alarm/FileTemplateRepository.js";

const ownerKey = "test-owner";

describe("FileTemplateRepository", () => {
  const repo = new FileTemplateRepository();

  afterAll(async () => {
    await fs.rm("data", { recursive: true, force: true });
  });

  it("registers and loads template", async () => {
    const template = {
      id: "tpl_1",
      key: "test",
      entries: [],
      repeat: false,
      offsetMinutes: 0,
    };

    await repo.register(ownerKey, template);

    const all = await repo.getAll(ownerKey);
    expect(all).toHaveLength(1);
    expect(all[0].id).toBe("tpl_1");
  });

  it("deletes template", async () => {
    await repo.delete(ownerKey, "tpl_1");
    const all = await repo.getAll(ownerKey);
    expect(all).toHaveLength(0);
  });

  it("overwrites template with same id", async () => {
  const repo = new FileTemplateRepository();
  const ownerKey = "overwrite-test";

  await repo.register(ownerKey, { id: "tpl", key: "A", entries: [], repeat:false, offsetMinutes:0 });
  await repo.register(ownerKey, { id: "tpl", key: "B", entries: [], repeat:false, offsetMinutes:0 });

  const all = await repo.getAll(ownerKey);
  expect(all).toHaveLength(1);
  expect(all[0].key).toBe("B");
});

});
