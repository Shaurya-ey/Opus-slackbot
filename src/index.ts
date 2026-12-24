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
    app.command("/opus-help", async ({ ack, say }) => {
        await ack();
        await say(
            "Hey! Here's what I can do for you:\n\n" +
            " `/woof` - Make me bark\n" +
            " `/opus-help` - Show this command list\n" +
            " `/opus-secret` - Get a hint for secret\n" +
            " `/opus-coffee-brk` - Get a random coffee message"
        );
    });

    // make opus bark
    app.command("/woof", async ({ ack, say }) =>{
        await ack();
        await say("Bhaw bhaw");
    });

    // secret codeword hint
    app.command("/opus-secret", async ({ ack, say }) =>{
        await ack();
        await say("Sshhhh.... try saying 'hey opus'");
    });

    // random coffee break message
    app.command("/opus-coffee-brk", async ({ ack, say }) =>{
        await ack();
        const messages = [
            "Time for a coffee break! ☕",
            "Take a break, you deserve it! ☕",
            "Stay hydrated and keep building! ☕"
        ];

        const randomMessage = messages[
            Math.floor(Math.random() * messages.length)
        ] ?? "Time for a coffee break! ☕";

        await say(randomMessage);
    });

    // send gift
    app.command("/opus-gift", async ({ ack, command, client }) => {
        await ack();

        await client.views.open({
            trigger_id: command.trigger_id,
            view: {
                type: "modal",
                callback_id: "opus_gift_submission",
                private_metadata: command.channel_id,

                title: {
                    type: "plain_text",
                    text: "Send Christmas gift"
                },
                submit:{
                    type: "plain_text",
                    text: "Send gift"
                },
                close:{
                    type: "plain_text",
                    text: "Cancel"
                },
                blocks:[
                    {
                        type: "input",
                        block_id: "gift_message",
                        label: {
                            type: "plain_text",
                            text: "Your message"
                        },
                        element: {
                            type: "plain_text_input",
                            action_id: "message",
                            multiline: true,
                            max_length: 200,
                            placeholder: {
                                type: "plain_text",
                                text: "write a christmas message to Shaurya..."
                            }
                        }
                    },
                    {
                        type: "input",
                        block_id: "gift_picture",
                        label: {
                            type: "plain_text",
                            text: "Choose your gift!"
                        },
                        element: {
                            type: "static_select",
                            action_id: "picture",
                            placeholder: {
                                type: "plain_text",
                                text: "Select a gift"
                            },
                            options: [
                                {
                                    text: {
                                        type: "plain_text",
                                        text: "Gift 1 (blue)"
                                    },
                                    value: "gift 1.png"
                                },
                                {
                                    text :{
                                        type: "plain_text",
                                        text: "Gift 2(Red)"
                                    },
                                    value: "gift 2.png"
                                },
                                {
                                    text: {
                                        type: "plain_text",
                                        text: "Gift 3(Peach)"
                                    },
                                    value: "gift 3.png"
                                },
                            ]
                        }
                    }
                ]
            }
        });
    });


    await app.start(process.env.PORT || 3000)

    app.logger.info('Your Slack bot is running!');
})();