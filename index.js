const axios = require("axios");

const apiHost = process.env.API_HOST || "localhost";
const apiPort = process.env.API_PORT || 3000;
const apiUrl = `http://${apiHost}:${apiPort}/`;

async function main() {
  setInterval(async () => {
    try {
      const res = await axios.get(apiUrl);
      const body = res.data;
      if (body && body["ok"] == true) {
        console.log("Success!");
      } else {
        console.error("Error!");
      }
    } catch {
      console.error("Cannot connect to the server!");
    }
  }, 1000);
}

main();
