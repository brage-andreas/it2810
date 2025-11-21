import { fromValue, never } from "wonka";
import { type Client } from "urql";
import { vi } from "vitest";

/**
 * Creates a mock Urql client for testing purposes.
 * @param mockData An object containing mock responses for queries and mutations.
 * @return A mock Urql Client.
 */
export const createMockClient = (mockData: { mutation: unknown; query: unknown }) => {
  const mockClient: Client = {
    exchanges: [],
    executeMutation: vi.fn(() => {
      return fromValue({ data: mockData.mutation });
    }),
    executeQuery: vi.fn(() => {
      return fromValue(mockData.query);
    }),
    executeSubscription: vi.fn(() => {
      return never;
    }),
    url: "mock-url",
  } as unknown as Client;

  return mockClient;
};
