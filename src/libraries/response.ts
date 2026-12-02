export interface Alt {
  url: string;
  altText: string;
}

// Cache for 6 hours
const CACHE = "s-maxage=21600, max-age=21600";
const NO_CACHE = "no-store";

// Build a new headers object for every response. Sharing one object between
// responses let a "no cache" response switch caching off for every later one.
function jsonHeaders(cacheControl: string): HeadersInit {
  return {
    "content-type": "application/json;charset=UTF-8",
    "access-control-allow-origin": "*",
    "cache-control": cacheControl,
  };
}

function jsonResponse(message: unknown, cacheControl: string): Response {
  const json = JSON.stringify({ status: "success", message: message });
  return new Response(json, { headers: jsonHeaders(cacheControl) });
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
  return new Response("No matching route.", {
    status: 404,
    headers: { "access-control-allow-origin": "*" },
  });
}

export function breedNotFound(): Response {
  const json = JSON.stringify({ status: "error", message: "Breed not found." });
  // no-store: a breed that is missing now may be added later
  return new Response(json, { status: 404, headers: jsonHeaders(NO_CACHE) });
}
