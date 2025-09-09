import { IHttpClient } from "../interfaces/IHttpClient";

export class SimpleHttpClient {
  private client: IHttpClient;

  constructor(client: IHttpClient) {
    this.client = client;
  }

  setClient(client: IHttpClient) {
    this.client = client;
  }

  async get<T>(url: string): Promise<T> {
    return this.client.get<T>(url);
  }
}
