import { expandTemplate } from "../../../domain/alarm/TemplateExpander.js";

describe("TemplateExpander", () => {
  it("expands template entries into alarms", () => {
    const template = {
      id: "tpl_1",
      repeat: false,
      offsetMinutes: 10,
      entries: [
        { et: "00:00", name: "A" },
        { et: "04:00", name: "B" },
      ],
    };

    const alarms = expandTemplate(template, {
      ownerId: "user-1",
      baseTime: new Date("2025-01-01T00:00:00Z"),
    });

    expect(alarms).toHaveLength(2);
    expect(alarms[0].displayName).toBe("A");
    expect(alarms[0].ownerId).toBe("user-1");
  });

  it("throws if ownerId is missing", () => {
  const template = {
    id: "tpl",
    repeat: false,
    offsetMinutes: 0,
    entries: [{ et: "00:00", name: "A" }],
  };

  expect(() =>
    expandTemplate(template, {})
  ).toThrow("ownerId is required");
});

});
