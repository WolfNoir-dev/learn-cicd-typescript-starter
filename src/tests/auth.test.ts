import { describe, expect, test } from "vitest";
import { getAPIKey } from "../api/auth.js";
import { IncomingHttpHeaders } from "http";

describe("getAPIKey", () => {
    test("should return api key for correct headers", () => {
        let headers: IncomingHttpHeaders = {
            authorization: "ApiKey xxxyyyzzz",
        };
        const result = getAPIKey(headers);

        expect(result).toBe("xxxyyyzzz")
    });

    test("should return null when authorization header is in wrong format", () => {
        let headers: IncomingHttpHeaders = {
            authorization: "Wrong format",
        };
        const result = getAPIKey(headers);

        expect(result).toBeNull();
    });

    test("should return null when authorization header is not provided", () => {
        let headers: IncomingHttpHeaders = {};
        const result = getAPIKey(headers);

        expect(result).toBeNull();
    });
})
