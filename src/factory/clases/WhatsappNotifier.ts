import { INotifier } from "../interface/INotifier";

export class WhatsappNotifier implements INotifier {
  send(to: string, message: string): void {
    console.log(`[WhatsApp] A: ${to} — ${message}`);
  }
}
