import { alarmManager } from "../../../app/alarm/alarmContext.js";

export function buildAlarmListPayload() {
  const runtimes = alarmManager
    .list()
    .slice()
    .sort(
      (a, b) =>
        a.triggerAt.getTime() - b.triggerAt.getTime()
    );

  if (runtimes.length === 0) {
    return {
      content: "📭 登録されているアラームはありません",
    };
  }

  const now = new Date();

  const embeds = runtimes.map((runtime) => {
    const alarm = runtime.alarm;

    const diffMs =
      runtime.triggerAt.getTime() - now.getTime();
    const diffMin = Math.ceil(diffMs / 60000);
    const remain =
      diffMin <= 0 ? "まもなく" : `あと ${diffMin} 分`;

    const repeatLabel = alarm.repeat ? "🔁 Repeat" : "1回のみ";

    return {
      title: alarm.displayName,
      description:
        `ET ${alarm.etTime} / ${repeatLabel}\n` +
        `⏱ ${remain}`,
      color: 0x4aa3ff,
    };
  });

  return {
    content: `⏰ アラーム一覧（最終更新: ${now.toLocaleTimeString()}）`,
    embeds,
    components: [
      {
        type: 1,
        components: [
          {
            type: 2,
            style: 2,
            label: "🔄 更新",
            custom_id: "alarm:list:refresh",
          },
        ],
      },
    ],
  };
}
