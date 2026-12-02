import { authRoute } from "capzero-auth-express";
export const POST = ({ request }) => authRoute(request);
