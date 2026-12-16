export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "filamenttest.pages.dev" || url.hostname === "www.filamenttest.tr") {
    url.hostname = "filamenttest.tr";
    url.protocol = "https:";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
