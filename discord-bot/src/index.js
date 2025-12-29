import "dotenv/config";

import { createDiscordClient } from "./discord/client.js";
import { registerReadyEvent } from "./discord/ready.js";
import { handleInteraction } from "./discord/interactionHandler.js";

import { alarmManager } from "./app/alarm/alarmContext.js";
import { Scheduler } from "./scheduler/Scheduler.js";
import { DiscordNotifier } from "./app/notifier/discordNotifier.js";
import { buildAlarmTriggeredPayload } from "./discord/message/alarm/AlarmTriggeredPayloadBuilder.js";

// ===== Process-level safety =====
process.on("unhandledRejection", (err) => {
  console.error("[unhandledRejection]", err);
});

process.on("uncaughtException", (err) => {
  console.error("[uncaughtException]", err);
  process.exit(1); // Supervisor(pm2/ECS)に再起動させる
});

// ===== Discord Client =====
const client = createDiscordClient();

registerReadyEvent(client);
client.on("interactionCreate", handleInteraction);

// ===== Alarm Runtime =====
const notifier = new DiscordNotifier(client);

const scheduler = new Scheduler({
  intervalMs: 30_000, // 30秒
  onTick: (now) => {
    const fired = alarmManager.tick(now);

    for (const runtime of fired) {
      const payload = buildAlarmTriggeredPayload(runtime);
      notifier.send(payload);
    }
  },
});

// ===== Start =====
async function main() {
  if (!process.env.DISCORD_TOKEN) {
    throw new Error("DISCORD_TOKEN is not set");
  }

  scheduler.start();
  await client.login(process.env.DISCORD_TOKEN);

  console.log("[Boot] Discord bot started");
}

main();
