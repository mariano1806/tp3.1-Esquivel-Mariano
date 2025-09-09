import { Professor } from "./clases/Professor";
import { Student } from "./clases/Student";

export async function runObserver() {
console.log("OBSERVER: Profesor → Alumnos");

const profesor = new Professor("Profesor");
const Maria = new Student("Maria");
const Pedro = new Student("Pedro");

profesor.subscribe(Maria);
profesor.subscribe(Pedro);

profesor.publish("TP1: Algoritmos - entrega viernes 18:00");

profesor.unsubscribe(Maria);

profesor.publish("TP2: Patrones - entrega martes 18:00");
}