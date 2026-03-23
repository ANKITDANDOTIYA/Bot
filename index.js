const { Client, Events, GatewayIntentBits } =  require('discord.js');
require('dotenv').config();

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent], });

client.on('messageCreate', (message) => {
    if(message.author.bot) return;
    if(message.content.startsWith('create')){
        const url = message.content.split(' ')[1];
        if(!url) return message.reply('Please provide a URL');
        return message.reply(`Here is your URL: ${url}`);
    }
    message.reply('Hello from bot'); 
   
}); 

client.on('interactionCreate', (interaction) => {
    console.log(interaction);
    interaction.reply('Pong!!');
});

client.login(process.env.TOKEN);