import { ET } from "eorzea-utils";
import { EtMessage } from "../../domain/message/et/EtMessage.js";
import { buildEtPayload } from "../../discord/message/et/EtDiscordPayloadBuilder.js";
import { DiscordNotifier } from "../../app/notifier/discordNotifier.js";

const notifier = new DiscordNotifier();

export async function execute(interaction) {
  const et = new ET().toString();

  const message = new EtMessage(et);
  const payload = buildEtPayload(message);

  await notifier.reply(interaction, payload);
}
