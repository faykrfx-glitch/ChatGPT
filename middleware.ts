export { default } from "next-auth/middleware";

export const config = {
  matcher: ["/dashboard/:path*", "/app/:path*", "/api/documents/:path*", "/api/ai/:path*"]
};
