import engine from "../assets/icons/engine.png";
import transmission from "../assets/icons/transmission.png";
import driveAxle from "../assets/icons/drive_axle.png";
import steeringAxle from "../assets/icons/steering_axle.png";
import technique from "../assets/icons/technique.png";

export default function getModelIcon(title) {
  switch (title) {
    case "Модель двигателя":
      return engine;
    case "Модель трансмиссии":
      return transmission;
    case "Модель ведущего моста":
      return driveAxle;
    case "Модель управляемого моста":
      return steeringAxle;
    case "Модель техники":
      return technique;
    default:
      return null;
  }
}
