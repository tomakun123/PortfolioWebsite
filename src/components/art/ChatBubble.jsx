// A message bubble inside an illustration
export default function ChatBubble({ x, y, width, text, fill = "#fff", color = "#14171f" }) {
  return (
    <>
      <rect x={x} y={y} width={width} height="60" rx="12" fill={fill} />
      <text x={x + 20} y={y + 38} fontSize="24" fill={color}>
        {text}
      </text>
    </>
  );
}
