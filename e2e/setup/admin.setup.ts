import { test as setup } from "@playwright/test";
import fs from "fs";
import path from "path";
import { login } from "../../commands/login";
import { env } from "../../env";

const authFile = path.join(__dirname, "../../.auth/admin.json");

setup("authenticate as admin", async ({ page }) => {
  fs.mkdirSync(path.dirname(authFile), { recursive: true });
  await login(page, env.ADMIN_USERNAME, env.ADMIN_PASSWORD);
  await page.context().storageState({ path: authFile });
});
