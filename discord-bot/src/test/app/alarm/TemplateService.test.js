import { TemplateService } from "../../../app/alarm/TemplateService.js";

describe("TemplateService", () => {
  it("applies template and registers alarms", async () => {
    const mockRepo = {
      getById: async () => ({
        id: "tpl_1",
        repeat: false,
        offsetMinutes: 0,
        entries: [{ et: "00:00", name: "A" }],
      }),
    };

    const registered = [];
    const mockAlarmManager = {
      registerAll: alarms => registered.push(...alarms),
    };

    const service = new TemplateService({
      templateRepository: mockRepo,
      alarmManager: mockAlarmManager,
    });

    const alarms = await service.apply("user-1", "tpl_1");

    expect(alarms).toHaveLength(1);
    expect(registered[0].ownerId).toBe("user-1");
  });

  it("throws if template not found", async () => {
  const service = new TemplateService({
    templateRepository: { getById: async () => null },
    alarmManager: { registerAll: () => {} },
  });

  await expect(
    service.apply("user-1", "tpl-x")
  ).rejects.toThrow("Template not found");
});

});
