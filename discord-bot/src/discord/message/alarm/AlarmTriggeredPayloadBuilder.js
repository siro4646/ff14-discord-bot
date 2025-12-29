/**
 * Alarm 発火時の DiscordPayload を生成する
 */
export function buildAlarmTriggeredPayload(runtime) {
  const alarm = runtime.alarm;

  return {
    // v1: 呼び出した本人にメンション
    content: `<@${alarm.ownerId}> ⏰ **アラーム通知**`,

    embeds: [
      {
        title: "Alarm Triggered",
        description: alarm.displayName,
        color: 0xff5555,
        fields: [
          {
            name: "ET",
            value: alarm.etTime,
            inline: true,
          },
          {
            name: "Repeat",
            value: alarm.repeat ? "Yes" : "No",
            inline: true,
          },
        ],
        timestamp: new Date().toISOString(),
      },
    ],
  };
}
