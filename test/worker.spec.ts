import { exports } from "cloudflare:workers";
import { ListObjectsV2Command, S3Client } from "@aws-sdk/client-s3";
import { mockClient } from "aws-sdk-client-mock";
import { afterEach, expect, test } from "vitest";

// These tests go through the Worker's real fetch handler, which builds its own
// S3 client from the R2_* bindings instead of using one injected by the test.

const s3Mock = mockClient(S3Client);

afterEach(() => {
  s3Mock.reset();
});

test("fetch handler routes requests", async () => {
  const res = await exports.default.fetch("http://localhost/nope");

  expect(res.status).toBe(404);
  expect(await res.text()).toBe("No matching route.");
});

test("fetch handler lists breeds and caches the listing in KV", async () => {
  s3Mock.on(ListObjectsV2Command).resolves({
    CommonPrefixes: [{ Prefix: "breeds/hound" }, { Prefix: "breeds/pug" }],
  });

  const res = await exports.default.fetch("http://localhost/api/breeds/list");

  expect(res.status).toBe(200);
  expect(await res.json()).toStrictEqual({
    status: "success",
    message: ["hound", "pug"],
  });

  // The client was built from the test bindings in vitest.config.ts
  const [call] = s3Mock.commandCalls(ListObjectsV2Command);
  expect(call.args[0].input.Bucket).toBe("TESTBUCKET");
  expect(await call.thisValue.config.credentials()).toMatchObject({
    accessKeyId: "test",
    secretAccessKey: "test",
  });

  // A second request is served from the KV cache without calling R2
  const cached = await exports.default.fetch(
    "http://localhost/api/breeds/list",
  );
  expect(await cached.json()).toStrictEqual({
    status: "success",
    message: ["hound", "pug"],
  });
  expect(s3Mock.commandCalls(ListObjectsV2Command)).toHaveLength(1);
});
