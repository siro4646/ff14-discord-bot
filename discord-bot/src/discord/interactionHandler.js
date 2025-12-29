import { interactionRouter } from "./interactionRouter.js";

export async function handleInteraction(interaction) {
  try {
    await interactionRouter.dispatch(interaction);
  } catch (err) {
    console.error("[InteractionError]", err);

    // 🔑 ここが超重要
    if (!interaction.replied && !interaction.deferred) {
      await interaction.reply({
        content: "⚠️ 処理中にエラーが発生しました",
        ephemeral: true,
      });
    }
  }
}
