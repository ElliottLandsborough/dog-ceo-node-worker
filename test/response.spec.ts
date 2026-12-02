import { expect, test } from "vitest";
import {
  breedNotFound,
  responseOneDimensional,
  responseOneDimensionalNoCache,
  responseStringNoCache,
  responseTwoDimensional,
  responseTwoDimensionalNoCache,
  responseTwoDimensionalWithAltNoCache,
  routeNotFound,
} from "@/libraries/response";

const CACHED = "s-maxage=21600, max-age=21600";

test("cached responses stay cached after a no-cache response", () => {
  expect(responseOneDimensional([]).headers.get("cache-control")).toBe(CACHED);

  // Each of these used to switch the shared headers to no-store
  responseOneDimensionalNoCache([]);
  responseStringNoCache("");
  responseTwoDimensionalNoCache({});
  responseTwoDimensionalWithAltNoCache([]);

  expect(responseOneDimensional([]).headers.get("cache-control")).toBe(CACHED);
  expect(responseTwoDimensional({}).headers.get("cache-control")).toBe(CACHED);
});

test("no-cache responses are not cached", () => {
  for (const res of [
    responseOneDimensionalNoCache([]),
    responseStringNoCache(""),
    responseTwoDimensionalNoCache({}),
    responseTwoDimensionalWithAltNoCache([]),
  ]) {
    expect(res.headers.get("cache-control")).toBe("no-store");
  }
});

test("success responses are JSON with CORS", async () => {
  const res = responseStringNoCache("hound");

  expect(res.status).toBe(200);
  expect(res.headers.get("content-type")).toBe(
    "application/json;charset=UTF-8",
  );
  expect(res.headers.get("access-control-allow-origin")).toBe("*");
  expect(await res.json()).toStrictEqual({
    status: "success",
    message: "hound",
  });
});

test("breed not found is a JSON 404 with CORS and no caching", async () => {
  const res = breedNotFound();

  expect(res.status).toBe(404);
  expect(res.headers.get("content-type")).toBe(
    "application/json;charset=UTF-8",
  );
  expect(res.headers.get("access-control-allow-origin")).toBe("*");
  expect(res.headers.get("cache-control")).toBe("no-store");
  expect(await res.json()).toStrictEqual({
    status: "error",
    message: "Breed not found.",
  });
});

test("route not found allows cross-origin requests", async () => {
  const res = routeNotFound();

  expect(res.status).toBe(404);
  expect(res.headers.get("access-control-allow-origin")).toBe("*");
  expect(await res.text()).toBe("No matching route.");
});
