import "@testing-library/jest-dom";
import { TextEncoder, TextDecoder } from "util";

(globalThis as unknown as { TextEncoder: typeof TextEncoder }).TextEncoder = TextEncoder;
(globalThis as unknown as { TextDecoder: typeof TextDecoder }).TextDecoder = TextDecoder;

// Now import node-fetch (CommonJS version that works with Jest)
const nodeFetch = require("node-fetch");
const { Request, Headers, Response } = nodeFetch;

// Add static json() method to Response (required by Next.js)
const OriginalResponse = Response;
(OriginalResponse as unknown as { json: typeof Response.json }).json = function(
  body: unknown,
  init?: ResponseInit
) {
  return new OriginalResponse(JSON.stringify(body), {
    ...init,
    headers: {
      "content-type": "application/json",
      ...init?.headers,
    },
  });
};

// Polyfill globals so NextRequest works
(globalThis as unknown as { Request: typeof Request }).Request = Request;
(globalThis as unknown as { Headers: typeof Headers }).Headers = Headers;
(globalThis as unknown as { Response: typeof Response }).Response = OriginalResponse;
(globalThis as unknown as { fetch: typeof fetch }).fetch = nodeFetch;

