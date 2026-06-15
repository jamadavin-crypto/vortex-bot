const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers
    ]
});

client.once("ready", () => {
    console.log(`Bot online als ${client.user.tag}`);
});

client.on("guildMemberAdd", async (member) => {
    try {
        const embed = new EmbedBuilder()
            .setTitle("⚠️ Sicherheitsprüfung")
            .setDescription("Willkommen! Dein Account wird aktuell manuell geprüft.")
            .setColor(0xffcc00)
            .setFooter({ text: "TOLLxz" })
            .setTimestamp();

        await member.send({ embeds: [embed] });
    } catch (err) {
        console.log("DM konnte nicht gesendet werden");
    }
});

client.login(process.env.TOKEN);