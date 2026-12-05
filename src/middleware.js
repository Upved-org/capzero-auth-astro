import { defineMiddleware } from "astro:middleware";
import { sessionIdentity } from "capzero-auth-express";
export const onRequest = defineMiddleware(async (context, next) => {
  if (context.url.pathname !== "/account") return next();
  const customer = await sessionIdentity(context.request);
  if (!customer)
    return new Response(
      '<main><h1>Access denied</h1><form action="/refresh" method="post"><button>Refresh session</button></form><form action="/login" method="post"><button>Sign in again</button></form></main>',
      {
        status: 401,
        headers: {
          "cache-control": "no-store",
          "content-type": "text/html; charset=utf-8",
        },
      },
    );
  context.locals.customer = customer;
  const response = await next();
  response.headers.set("cache-control", "private, no-store");
  return response;
});
