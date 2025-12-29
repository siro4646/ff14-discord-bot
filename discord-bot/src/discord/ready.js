export function registerReadyEvent(client) {
  client.once("ready", () => {
    console.log(`ログイン完了: ${client.user.tag}`);
  });
}
