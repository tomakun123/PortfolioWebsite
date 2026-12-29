import QuantumArt from "./QuantumArt";
import EtfArt from "./EtfArt";
import VideoArt from "./VideoArt";
import AncadArt from "./AncadArt";
import AirTicketArt from "./AirTicketArt";
import CaffeinatedArt from "./CaffeinatedArt";
import YouTubeArt from "./YouTubeArt";
import TranscriberArt from "./TranscriberArt";
import PortfolioArt from "./PortfolioArt";
import EncryptedArt from "./EncryptedArt";
import AesArt from "./AesArt";
import OtpArt from "./OtpArt";
import SproutArt from "./SproutArt";
import HackathonArt from "./HackathonArt";

// Matches `id` in src/data/projects.js. `background` is the scene's own
// background color, so the home page preview can fill its panel with it.
export const PROJECT_ART = {
  "quantum-svm": { Art: QuantumArt, background: "#a9c1ff" },
  "etf-classifier": { Art: EtfArt, background: "#ffd45c" },
  "video-pipeline": { Art: VideoArt, background: "#ff9b80" },
  ancad: { Art: AncadArt, background: "#5fd394" },
  "air-ticket": { Art: AirTicketArt, background: "#8fd3e8" },
  "caffeinated-windows": { Art: CaffeinatedArt, background: "#e0b98f" },
  "youtube-transformation": { Art: YouTubeArt, background: "#f6a5b4" },
  "text-transcriber": { Art: TranscriberArt, background: "#a8d8a0" },
  portfolio: { Art: PortfolioArt, background: "#b9c4e4" },
  "encrypted-analytics": { Art: EncryptedArt, background: "#c9b6f2" },
  "aes-advisor": { Art: AesArt, background: "#7fd6c9" },
  "one-time-pad": { Art: OtpArt, background: "#ff9fae" },
  sprout: { Art: SproutArt, background: "#bfe36b" },
  hackathon: { Art: HackathonArt, background: "#ffc46b" },
};
