import { createConnection } from "./src/config/db.js";
import express from "express";
import createUserRouter from "./src/user/user.router.js";
import autRouter from "./src/auth/auth.router.js";
import blogRoute from "./src/blog/blog.router.js";
import globalErrorHandler from "./src/middleware/globalErrorhandler.js";
const app = express();

app.use(express.json());
app.use("/api/user", createUserRouter);
app.use("/api", autRouter);
app.use("/api", blogRoute);
app.use(globalErrorHandler);

async function startServer() {
  const PORT = 4001;
  await createConnection();

  app.listen(PORT, () => {
    console.log(`server is listening on port ${PORT}`);
  });
}

startServer();
