import { app } from "./app.js";
import { connectDatabase } from "./config/db.js";
import { env } from "./config/env.js";

async function bootstrap() {
  await connectDatabase();
  app.listen(Number(env.PORT), () => {
    console.log(`API running on http://localhost:${env.PORT}`);
  });
}

void bootstrap();
