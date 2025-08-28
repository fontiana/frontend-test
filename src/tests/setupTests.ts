import "@testing-library/jest-dom"
import "whatwg-fetch"
import { server } from "./testServer"
import { beforeAll, afterEach, afterAll } from "vitest"

beforeAll(() => server.listen({ onUnhandledRequest: "warn" }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
