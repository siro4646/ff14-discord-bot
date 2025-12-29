import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import { REST, Routes } from "discord.js";
import "dotenv/config";

const commands = [];
const commandsPath = path.resolve("src/commands");

console.log("=== Slash Command 登録開始 ===");

for (const dir of fs.readdirSync(commandsPath)) {
  const defPath = path.join(commandsPath, dir, "definition.js");

  if (!fs.existsSync(defPath)) {
    console.warn(`[SKIP] ${dir}: definition.js が存在しません`);
    continue;
  }

  try {
    const moduleUrl = pathToFileURL(defPath);
    const imported = await import(moduleUrl.href);

    if (!imported.data) {
      throw new Error("export const data が存在しません");
    }

    const json = imported.data.toJSON();
    commands.push(json);

    console.log(`[OK] ${dir}: 登録対象に追加`);
  } catch (err) {
    console.error(`[NG] ${dir}: ${err.message}`);
  }
}

if (commands.length === 0) {
  console.error("登録可能なコマンドが0件のため、登録処理を中断します");
  process.exit(1);
}

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

await rest.put(
  Routes.applicationCommands(process.env.CLIENT_ID),
  { body: commands }
);

console.log(`=== 登録完了: ${commands.length} 件 ===`);
