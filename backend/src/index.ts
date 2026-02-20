import { createApp } from "./app";
import { env, validateEnv } from "./config/env";

validateEnv();

const app = createApp();

app.listen(env.PORT, () => {
  console.log(`[server] running on http://localhost:${env.PORT}`);
  console.log(`[server] CORS_ORIGIN=${env.CORS_ORIGIN}`);
  console.log(`[server] USE_KREO=${env.USE_KREO}`);
});
