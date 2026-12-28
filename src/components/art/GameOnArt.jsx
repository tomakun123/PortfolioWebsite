import ArtFrame from "./ArtFrame";
import ChatBubble from "./ChatBubble";
import { seededRandom } from "../../utils/seededRandom";

// Voice waveform: white for the caller so far, navy for what is still to come
const random = seededRandom(11);
const BARS = Array.from({ length: 58 }, (_, i) => ({
  x: 30 + i * 10,
  height: 14 + 150 * Math.abs(Math.sin(i / 4.1) * Math.sin(i / 11 + 0.4)) * (0.6 + 0.4 * random()),
  fill: i < 34 ? "#fff" : "#4a5a95",
}));

export default function GameOnArt() {
  return (
    <ArtFrame label="The sound wave of a phone call, with the agent offering a time" background="#97a7db">
      {BARS.map((b) => (
        <rect key={b.x} x={b.x} y={140 - b.height / 2} width="6" height={b.height} rx="3" fill={b.fill} />
      ))}
      <ChatBubble x={30} y={270} width={430} text="“Does Thursday at 3 work for you?”" />
    </ArtFrame>
  );
}
