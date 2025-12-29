import { templateRootHandler } from "./gui.js";

export async function execute(interaction) {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName !== "template") return;

  await templateRootHandler(interaction);
}
