import ArtFrame from "./ArtFrame";
import ChatBubble from "./ChatBubble";

export default function EqualExpertsArt() {
  return (
    <ArtFrame label="A chat reminder that a timesheet is due, and a reply saying it is done" background="#bfe3ff">
      <circle cx="74" cy="94" r="26" fill="#14171f" />
      <path d="M74 80v15l10 6" fill="none" stroke="#fff" strokeWidth="4" />
      <ChatBubble x={116} y={64} width={400} text="Your timesheet is due today." />
      <ChatBubble x={116} y={136} width={220} text="Open timesheet" fill="#14171f" color="#fff" />
      <ChatBubble x={300} y={234} width={200} text="Done, thanks!" />
      <circle cx="540" cy="264" r="26" fill="#ff8f6b" />
    </ArtFrame>
  );
}
