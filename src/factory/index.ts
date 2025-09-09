import { NotifierFactory } from "./clases/NotifierFactory";

export function runFactory() {
  console.log("\n=== FACTORY: Crear notificaciones (Email/SMS/WhatsApp) ===");

  const emailNotifier = NotifierFactory.create("email");
  emailNotifier.send("nacho@gmail.com.ar", "Recordatorio de clase a las 10:00.");

  const smsNotifier = NotifierFactory.create("sms");
  smsNotifier.send("+5493704567382", "Tu nota de TP1 ya está disponible.");

  const whatsappNotifier = NotifierFactory.create("whatsapp");
  whatsappNotifier.send("+5493704567382", "Se reprogramó la clase para mañana 9:00.");
}
