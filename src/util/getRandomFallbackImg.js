import fallback1 from "../assets/fallback1.jpg";
import fallback2 from "../assets/fallback2.jpg";
import fallback3 from "../assets/fallback3.jpg";

const fallbackImages = [fallback1, fallback2, fallback3];

export default function getRandomFallbackImg() {
  const randomIndex = Math.floor(Math.random() * fallbackImages.length);

  return fallbackImages[randomIndex];
}
