export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const targetUrl = new URL(url.pathname + url.search, env.BACKEND_URL);

  const headers = new Headers(request.headers);
  headers.delete("host");

  const proxyRequest = new Request(targetUrl.toString(), {
    method: request.method,
    headers,
    body: request.method !== "GET" && request.method !== "HEAD" ? request.body : undefined,
    redirect: "manual",
  });

  return fetch(proxyRequest);
}