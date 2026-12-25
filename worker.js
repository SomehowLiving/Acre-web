// The pages are static files. This only answers calls to the backend, which
// isn't hosted right now, so people see a clear message instead of a network
// error. To use a real backend, set VITE_BACKEND_VERIFY_URL at build time.
const MESSAGE = "The backend for this demo isn't running right now.";

const BACKEND_PATHS = ["/api", "/verify-proof", "/verify-worker-profile"];

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (!BACKEND_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"))) return env.ASSETS.fetch(request);
    return Response.json(
      { success: false, error: MESSAGE, message: MESSAGE, detail: MESSAGE },
      { status: 503, headers: { "cache-control": "no-store" } },
    );
  },
};
