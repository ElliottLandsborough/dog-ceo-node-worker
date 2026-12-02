export interface Alt {
  url: string;
  altText: string;
}

// Cache for 6 hours
const CACHE = "s-maxage=21600, max-age=21600";
const NO_CACHE = "no-store";

// Build a new headers object for every response. Sharing one object between
// responses let a "no cache" response switch caching off for every later one.
function jsonResponse(message: unknown, cacheControl: string): Response {
  const json = JSON.stringify({ status: "success", message: message });
  return new Response(json, {
    headers: {
      "content-type": "application/json;charset=UTF-8",
      "access-control-allow-origin": "*",
      "cache-control": cacheControl,
    },
  });
}

export function responseTwoDimensional(data: {
  [k: string]: string[];
}): Response {
  return jsonResponse(data, CACHE);
}

export function responseTwoDimensionalNoCache(data: {
  [k: string]: string[];
}): Response {
  return jsonResponse(data, NO_CACHE);
}

export function responseTwoDimensionalWithAltNoCache(data: Alt[]): Response {
  return jsonResponse(data, NO_CACHE);
}

export function responseOneDimensional(data: string[]): Response {
  return jsonResponse(data, CACHE);
}

export function responseOneDimensionalNoCache(data: string[]): Response {
  return jsonResponse(data, NO_CACHE);
}

export function responseStringNoCache(data: string): Response {
  return jsonResponse(data, NO_CACHE);
}

export function routeNotFound(): Response {
  return new Response("No matching route.", { status: 404 });
}

export function breedNotFound(): Response {
  const json = JSON.stringify({ status: "error", message: "Breed not found." });
  return new Response(json, { status: 404 });
}
