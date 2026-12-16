import { NextResponse } from "next/server";

// A real app mints a random nonce per request. Here the visitor names it, so a
// nonce in the HTML can be traced back to the request it came from.
export function proxy(request) {
  const nonce = request.headers.get("x-visitor") ?? crypto.randomUUID();
  const csp = `script-src 'nonce-${nonce}' 'strict-dynamic'`;
  const headers = new Headers(request.headers);
  headers.set("content-security-policy", csp);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("content-security-policy", csp);
  return response;
}

export const config = { matcher: "/page" };
