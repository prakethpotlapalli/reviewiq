type SentimentBadgeProps = {
  sentiment: "Positive" | "Neutral" | "Negative" | string;
  size?: "sm" | "md";
};

export default function SentimentBadge({ sentiment, size = "md" }: SentimentBadgeProps) {
  const config = {
    Positive: {
      bg: "bg-green-500/10",
      border: "border-green-500/20",
      text: "text-green-400",
      dot: "bg-green-400",
    },
    Neutral: {
      bg: "bg-yellow-500/10",
      border: "border-yellow-500/20",
      text: "text-yellow-400",
      dot: "bg-yellow-400",
    },
    Negative: {
      bg: "bg-red-500/10",
      border: "border-red-500/20",
      text: "text-red-400",
      dot: "bg-red-400",
    },
  };

  const style = config[sentiment as keyof typeof config] || config.Neutral;
  const padding = size === "sm" ? "px-2 py-0.5" : "px-2.5 py-1";
  const textSize = size === "sm" ? "text-xs" : "text-xs";

  return (
    <span
      className={`inline-flex items-center gap-1.5 ${padding} rounded-full border ${style.bg} ${style.border} ${style.text} ${textSize} font-medium`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {sentiment}
    </span>
  );
}
