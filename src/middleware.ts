import { auth } from "@/lib/auth";

export default auth((req) => {
  const path = req.nextUrl.pathname;
  const user = req.auth?.user as any;

  if (path.startsWith("/admin")) {
    if (!user) {
      return Response.redirect(new URL("/sign-in?callbackUrl=" + path, req.url));
    }
    if (user.role !== "ADMIN") {
      return Response.redirect(new URL("/", req.url));
    }
  }

  if (path.startsWith("/account") && !user) {
    return Response.redirect(new URL("/sign-in?callbackUrl=" + path, req.url));
  }
});

export const config = {
  matcher: ["/admin/:path*", "/account/:path*"],
};
