import { defineMiddleware } from "astro:middleware";
import { sessionIdentity } from "capzero-auth-express";
export const onRequest = defineMiddleware(async (context, next) => {
  if (context.url.pathname !== "/account") return next();
  const customer = await sessionIdentity(context.request);
  if (!customer)
    return new Response("Access denied.", {
      status: 401,
      headers: { "cache-control": "no-store" },
    });
  context.locals.customer = customer;
  const response = await next();
  response.headers.set("cache-control", "private, no-store");
  return response;
});
