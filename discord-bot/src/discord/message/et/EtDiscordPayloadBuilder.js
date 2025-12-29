import { EmbedBuilder } from "discord.js";
import "../../../app/notifier/DiscordPayload.js";

/**
 * @param {import("../../../domain/message/et/EtMessage.js").EtMessage} message
 * @returns {import("../../../app/notifier/DiscordPayload.js").DiscordPayload}
 */
export function buildEtPayload(message) {
  const embed = new EmbedBuilder()
    .setTitle("現在のエオルゼア時間")
    .setDescription(message.et)
    .setTimestamp(message.createdAt);

  return {
    embeds: [embed],
  };
}
