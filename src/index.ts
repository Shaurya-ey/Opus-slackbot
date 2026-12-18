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

    await app.start(process.env.PORT || 3000)

    app.logger.info('Your Slack bot is running!');
})();