const PuppetBridge = require("matrix-puppet-bridge");
const InstagramAPI = require("./instagram");

const config = require("./config.yaml");

const bridge = new PuppetBridge(config);
const instagram = new InstagramAPI(process.env.INSTAGRAM_ACCESS_TOKEN);

bridge.on("message", async (userId, roomId, message) => {
  // Send message from Matrix to Instagram
  await instagram.sendMessageToInstagram(message);
});

async function main() {
  await bridge.init();
  await instagram.startPollingMessages(bridge);
  console.log("Instagram bridge running.");
}

main();

