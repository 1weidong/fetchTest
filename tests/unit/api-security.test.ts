import { describe, expect, it } from "vitest"

import { assertApiBaseURL, assertApiPath } from "../../utils/api-security"

describe("API baseURL", () => {
  it("接受本地 Nitro API", () => {
    expect(assertApiBaseURL("/api")).toBe("/api")
  })

  it("接受 HTTPS API", () => {
    expect(assertApiBaseURL("https://catalog.example.com")).toBe(
      "https://catalog.example.com",
    )
  })

  it.each([
    "http://catalog.example.com",
    "https://user:pass@example.com",
    "https://example.com?token=abc",
    "https://example.com#section",
  ])("拒绝不安全的 baseURL: %s", (url) => {
    expect(() => assertApiBaseURL(url)).toThrow()
  })
})

describe("API path", () => {
  it.each(["/products", "/products/1", "/orders/abc-123"])(
    "接受合法路径: %s",
    (path) => {
      expect(() => assertApiPath(path)).not.toThrow()
    },
  )

  it.each([
    "https://evil.example.com/data",
    "//evil.example.com/data",
    "/products/../admin",
    "/products/%2e%2e/admin",
    "/products/%2Fadmin",
    "/products\\admin",
  ])("拒绝不安全路径: %s", (path) => {
    expect(() => assertApiPath(path)).toThrow()
  })
})
