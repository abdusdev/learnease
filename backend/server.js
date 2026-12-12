import app from "./app.js";
import { connectDatabase } from "./config/db.js";
import { env } from "./config/env.js";

connectDatabase().catch((error) => console.error(error));
app.listen(env.port, () => console.log(`Server running on port ${env.port}`));
