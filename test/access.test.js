import assert from "node:assert/strict";
import test from "node:test";
import { protectedApi, authRoute } from "capzero-auth-express";
test("an anonymous protected request is denied and foreign origins cannot start a session", async () => {
  Object.assign(process.env, {
    APP_ORIGIN: "https://garden.example.test",
    CAPZERO_ISSUER: "https://login.example.test",
    CAPZERO_CLIENT_ID: "sample",
    CAPZERO_RESOURCE: "https://garden.example.test/api/me",
  });
  const api = await protectedApi(
    new Request("https://garden.example.test/api/me"),
  );
  assert.equal(api.status, 401);
  const start = await authRoute(
    new Request("https://garden.example.test/login", {
      method: "POST",
      headers: { origin: "https://elsewhere.example.test" },
    }),
  );
  assert.equal(start.status, 403);
});
