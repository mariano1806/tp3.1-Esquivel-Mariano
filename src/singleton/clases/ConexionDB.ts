import { IConexionDB } from "../interfaces/IConexionDB";

export class ConexionDB implements IConexionDB {
  private static instance: ConexionDB;
  private connected: boolean = false;

  private constructor(
    private readonly user: string,
    private readonly host: string,
    private readonly port: number
  ) {}

  // Método estático para obtener la única instancia
  public static getInstance(): ConexionDB {
    if (!ConexionDB.instance) {
      ConexionDB.instance = new ConexionDB("inventario_user", "localhost", 5432);
    }
    return ConexionDB.instance;
  }

  connect(): void {
    if (!this.connected) {
      console.log(
        `Conectado a DB -> ${this.user}@${this.host}:${this.port}`
      );
      this.connected = true;
    } else {
      console.log("DB ya está conectada (Singleton).");
    }
  }

  disconnect(): void {
    if (this.connected) {
      console.log("Desconectado de la DB.");
      this.connected = false;
    } else {
      console.log("DB ya está desconectada.");
    }
  }

  isConnected(): boolean {
    return this.connected;
  }
}
