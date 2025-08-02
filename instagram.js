const axios = require("axios");

class InstagramAPI {
  constructor(accessToken) {
    this.accessToken = accessToken;
    this.baseUrl = "https://graph.facebook.com/v18.0";
    this.igBusinessId = process.env.INSTAGRAM_BUSINESS_ID;
  }

  async sendMessageToInstagram(message) {
    // You’d use this to comment, DM, or post depending on scope
    // Placeholder logic:
    console.log(`[INSTAGRAM] Message to send: ${message}`);
  }

  async fetchMessages() {
    // Fetch latest DMs/comments (if permitted by IG API)
    const url = `${this.baseUrl}/${this.igBusinessId}/conversations?access_token=${this.accessToken}`;
    try {
      const res = await axios.get(url);
      return res.data.data;
    } catch (err) {
      console.error("Failed to fetch messages:", err.message);
      return [];
    }
  }

  async startPollingMessages(bridge) {
    setInterval(async () => {
      const messages = await this.fetchMessages();
      for (let msg of messages) {
        // Relay to Matrix (simplified)
        await bridge.sendMessage({
          userId: "instagram_bot",
          roomId: "!your-matrix-room-id",
          text: msg.message,
        });
      }
    }, 10000); // Poll every 10s
  }
}

module.exports = InstagramAPI;

