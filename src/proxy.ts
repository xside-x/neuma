import { NextResponse } from "next/server";
export { intlayerProxy as proxy } from "next-intlayer/proxy";

export default function proxy () {
  return NextResponse.next();
}

export const config = {
  matcher: ["/tasks/:path*", "/projects/:path*", "/settings/:path*", "/((?!api|static|assets|robots|sitemap|sw|service-worker|manifest|.*\\..*|_next).*)"],
};