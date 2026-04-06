import { test as setup } from "@playwright/test";
import fs from "fs";
import path from "path";
import { login } from "../../commands/login";
import { env } from "../../env";

const authFile = path.join(__dirname, "../../.auth/user.json");

setup("authenticate as user", async ({ page }) => {
  fs.mkdirSync(path.dirname(authFile), { recursive: true });
  await login(page, env.USERNAME, env.PASSWORD);
  await page.context().storageState({ path: authFile });
});
