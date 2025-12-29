import { chatCommandHandlers } from "./routes/chatCommands.js";
import { buttonHandlers, regexButtonHandlers } from "./routes/buttons.js";
import { modalHandlers } from "./routes/modals.js";
import { selectMenuHandlers } from "./routes/selectMenus.js";

export const interactionRouter = {
  async dispatch(interaction) {
    // Slash Command
    if (interaction.isChatInputCommand()) {
      const handler = chatCommandHandlers[interaction.commandName];
      if (handler) {
        await handler(interaction);
      }
      return;
    }

    // Select Menu
    if (interaction.isStringSelectMenu()) {
      const handler = selectMenuHandlers[interaction.customId];
      if (handler) {
        await handler(interaction);
      }
      return;
    }

    // Button
    if (interaction.isButton()) {
      const id = interaction.customId;

      // ① 完全一致
      if (buttonHandlers[id]) {
        await buttonHandlers[id](interaction);
        return;
      }

      // ② 正規表現
      for (const h of regexButtonHandlers) {
        const match = id.match(h.id);
        if (match) {
          await h.execute(interaction, match);
          return;
        }
      }

      console.warn("Unhandled button:", id);
      return;
    }

// Modal
if (interaction.isModalSubmit()) {
  const id = interaction.customId;

  // 完全一致
  if (modalHandlers[id]) {
    await modalHandlers[id](interaction);
    return;
  }

  // prefix（template:item:add:modal:xxx）
  const prefix = id.split(":").slice(0, 4).join(":");
  if (modalHandlers[prefix]) {
    await modalHandlers[prefix](interaction);
    return;
  }

  console.warn("Unhandled modal:", id);
  return;
}
  },
};
