import maritimeShipImage from "../assets/images/maritime-ship.jpg";

export const fallbackImage = maritimeShipImage;

export function handleImageError(event) {
  const image = event.currentTarget;
  if (image.src !== fallbackImage) {
    image.src = fallbackImage;
  }
}
