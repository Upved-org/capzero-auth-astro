import { protectedApi } from "capzero-auth-express";
export const GET = ({ request }) => protectedApi(request);
