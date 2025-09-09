import { INotifier } from "../interface/INotifier";
import { EmailNotifier } from "./EmailNotifier";
import { SmsNotifier } from "./SmsNotifier";
import { WhatsappNotifier } from "./WhatsappNotifier";
import { Channel } from "../interface/channel";

export class NotifierFactory {
  static create(channel: Channel): INotifier {
    switch (channel) {
      case "email":
        return new EmailNotifier();
      case "sms":
        return new SmsNotifier();
      case "whatsapp":
        return new WhatsappNotifier();
      default:
        throw new Error(`Canal no soportado: ${channel}`);
    }
  }
}
