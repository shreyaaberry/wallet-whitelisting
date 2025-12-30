require("dotenv").config();
const { Client, GatewayIntentBits, Events } = require("discord.js");

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once("ready", () => {
  console.log("Bot is live");
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  // STEP A3: ROLE CHECK
  const hasIP = interaction.member.roles.cache.some(
    r => r.name === "IP lord"
  );

  if (!hasIP) {
    await interaction.reply({
      content: "❌ You must verify first. Click **Let’s Go** above to unlock IP access.",
      ephemeral: true
    });
    return;
  }

  // TEMP success response (to prove gating works)
  await interaction.reply({
    content: "✅ You are IP verified. Wallet linking will go here next.",
    ephemeral: true
  });
});

client.login(process.env.DISCORD_TOKEN);
