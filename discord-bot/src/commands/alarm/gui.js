// src/commands/alarm/gui.js
export async function alarmRootHandler(interaction) {
  await interaction.reply({
    content: "操作を選択してね",
    components: [
      {
        type: 1,
        components: [
          {
            type: 2,
            style: 1,
            label: "➕ Add",
            custom_id: "alarm:add",
          },
          {
            type: 2,
            style: 2,
            label: "📋 List",
            custom_id: "alarm:list",
          },
        ],
      },
    ],
    ephemeral: true,
  });
}
