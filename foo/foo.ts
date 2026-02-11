import { api } from "encore.dev/api";
import { hello } from "~encore/clients";

export const greeting = api(
  { method: "GET", path: "/greeting/:name", expose: true },
  async ({ name }: { name: string }) => {
    const message = await hello.get();
    return { response: `${message.message} ${name}!` };
  },
);
