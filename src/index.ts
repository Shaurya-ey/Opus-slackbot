import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say, client }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            const result = await say(`Heyo <@${event.user}>! Welcome to the channel! :yay-67:`);

            await app.client.reactions.add({
                    channel: event.channel,
                    timestamp: result.ts!,
                    name: "rock-sus",
                });
        }
    });

    // secret message
    app.message("yo opus",async ({say}) => {
        await say("Bhaw-Bhaw");
    })

    // show available commands
    app.command("/opus-help", async ({ ack, respond }) => {
        await ack();
        await respond(
            "Hey! Here's what I can do for you:\n\n" +
            " `/woof` - Make me bark\n" +
            " `/opus-help` - Show this command list\n" +
            " `/opus-secret` - Get a hint for secret\n" +
            " `/opus-coffee-brk` - Get a random coffee message"
        );
    });

    // make opus bark
    app.command("/woof", async ({ ack, respond }) =>{
        await ack();
        await respond("Bhaw bhaw");
    });

    // secret codeword hint
    app.command("/opus-secret", async ({ ack, respond }) =>{
        await ack();
        await respond("Sshhhh.... try saying 'hey opus'");
    });

    // random coffee break message
    app.command("/opus-coffee-brk", async ({ack, respond}) =>{
        await ack();
        const messages = [
            "Time for a coffee break! ☕",
            "Take a break, you deserve it! ☕",
            "Stay hydrated and keep building! ☕"
        ];

        const randomMessage = messages[
            Math.floor(Math.random() * messages.length)
        ] ?? "Time for a coffee break! ☕";

        await respond(randomMessage);
    });


    await app.start(process.env.PORT || 3000)

    app.logger.info('Your Slack bot is running!');
})();