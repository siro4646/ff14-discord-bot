import "./DiscordPayload.js";

export class DiscordNotifier {
  /**
   * @param {import("./DiscordPayload.js").DiscordPayload} payload
   */

   constructor(client) {
    this.client = client;
    this.defaultChannelId = process.env.ALARM_CHANNEL_ID;
  }

  async reply(interaction, payload) {
    await interaction.reply(payload);
  }

  async followUp(interaction, payload) {
    await interaction.followUp(payload);
  }

  async sendToChannel(channel, payload) {
    await channel.send(payload);
  }
async send(payload) {
    const channelId =
      payload.channelId ?? this.defaultChannelId;

    if (!channelId) {
      throw new Error("DiscordNotifier: channelId is required");
    }

    const channel = await this.client.channels.fetch(channelId);
    await channel.send(payload);
  }
}
