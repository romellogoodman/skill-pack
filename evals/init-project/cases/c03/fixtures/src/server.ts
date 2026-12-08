import { createApp, API_VERSION } from "./app.js";
import { openDb } from "./db/index.js";

const port = Number(process.env.PORT ?? 4000);

createApp(openDb()).listen(port, () => {
  console.log(`pantry-api v${API_VERSION} listening on :${port}`);
});
