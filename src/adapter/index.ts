import { FetchAdapter } from "./clases/FetchAdapter";
import { AxiosAdapter } from "./clases/AxiosAdapter";
import { SimpleHttpClient } from "./clases/SimpleHttpClient";

export async function runAdapter() {
  console.log("ADAPTER: Fetch ↔ Axios");

  const url = "https://jsonplaceholder.typicode.com/todos/50";

  const fetchClient = new SimpleHttpClient(new FetchAdapter());
  const dataFetch = await fetchClient.get<any>(url);
  console.log("Con fetch:", dataFetch);

  fetchClient.setClient(new AxiosAdapter());
  const dataAxios = await fetchClient.get<any>(url);
  console.log("Con axios:", dataAxios);
}
