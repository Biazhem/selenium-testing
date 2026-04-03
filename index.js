import { loginTest } from "./tests/login.test.js";

const run = async () => {
  console.log("Starting login test...");
  // Keep the event loop alive while the driver starts.
  const keepAlive = setInterval(() => {}, 1000);
  try {
    await loginTest();
    console.log("Login test completed.");
  } finally {
    clearInterval(keepAlive);
  }
};

run()
  .then(() => {
    process.exitCode = 0;
  })
  .catch((err) => {
    console.error("Login test failed:", err?.message ?? err);
    process.exitCode = 1;
  });
