import { authRoute } from "capzero-auth-express";
export const GET = ({ request }) => authRoute(request);
