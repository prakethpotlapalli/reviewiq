import { LucideIcon } from "lucide-react";

type InsightCardProps = {
  title: string;
  icon: LucideIcon;
  items: string[];
  accentColor?: "blue" | "green" | "red" | "yellow" | "purple";
};

const colorMap = {
  blue: {
    icon: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    bullet: "bg-blue-500",
  },
  green: {
    icon: "text-green-400 bg-green-500/10 border-green-500/20",
    bullet: "bg-green-500",
  },
  red: {
    icon: "text-red-400 bg-red-500/10 border-red-500/20",
    bullet: "bg-red-500",
  },
  yellow: {
    icon: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
    bullet: "bg-yellow-500",
  },
  purple: {
    icon: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    bullet: "bg-purple-500",
  },
};

export default function InsightCard({
  title,
  icon: Icon,
  items,
  accentColor = "blue",
}: InsightCardProps) {
  const colors = colorMap[accentColor];

  return (
    <div className="bg-[#111111] border border-[#1a1a1a] rounded-xl p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-9 h-9 rounded-lg border flex items-center justify-center ${colors.icon}`}>
          <Icon className="w-4 h-4" />
        </div>
        <h3 className="text-white font-semibold text-sm">{title}</h3>
      </div>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-400">
            <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${colors.bullet}`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
