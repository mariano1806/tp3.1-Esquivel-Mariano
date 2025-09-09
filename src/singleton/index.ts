import { ConexionDB } from "./clases/ConexionDB";

export function runSingleton() {
  console.log("SINGLETON: ConexionDB de Inventario");

  const db1 = ConexionDB.getInstance();
  db1.connect();
  db1.connect();

  const db2 = ConexionDB.getInstance();
  db2.disconnect();
  db2.disconnect();
}
