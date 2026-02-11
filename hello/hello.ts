import { api } from "encore.dev/api";

export interface Response {
  message: string;
}

export const get = api(
  { method: "GET", path: "/hello", expose: true },
  async (): Promise<Response> => {
    return { message: "Hello" };
  },
);
