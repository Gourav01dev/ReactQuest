import PocketBase from "pocketbase";

class PocketBaseClient {
  private static instance: PocketBase | null = null;

  private constructor() {}

  public static getInstance(): PocketBase {
    if (!PocketBaseClient.instance) {
      const url = process.env.POCKETBASE_URL || "http://127.0.0.1:8090";
      PocketBaseClient.instance = new PocketBase(url);
    }
    return PocketBaseClient.instance;
  }

  public static resetInstance(): void {
    PocketBaseClient.instance = null;
  }
}

export const pb = PocketBaseClient.getInstance();

export type AuthModel = {
  id: string;
  email: string;
  name: string;
  created: string;
  updated: string;
};
