import React from "react";
import {
  AlertTriangle,
  Radio,
  Sparkles,
  Info,
  MapPin,
} from "lucide-react";

const typeConfig = {
  announcement: {
    bg: "bg-red-50",
    border: "border-red-400",
    badge: "Important",
    badgeBg: "bg-red-200",
    icon: <AlertTriangle size={18} />,
  },
  live: {
    bg: "bg-green-50",
    border: "border-green-400",
    badge: "Live",
    badgeBg: "bg-green-200",
    icon: <Radio size={18} />,
  },
  highlight: {
    bg: "bg-yellow-50",
    border: "border-yellow-400",
    badge: "Upcoming",
    badgeBg: "bg-yellow-200",
    icon: <Sparkles size={18} />,
  },
  logistics: {
    bg: "bg-blue-50",
    border: "border-blue-400",
    badge: "Info",
    badgeBg: "bg-blue-200",
    icon: <Info size={18} />,
  },
};

const NewsCard = ({
  type = "announcement",
  title,
  desc,
  location,
}) => {
  const config = typeConfig[type];

  return (
    <div
      className={`
        ${config.bg}
        border-l-4 ${config.border}
        rounded-2xl p-5 shadow-sm
        hover:shadow-md transition
      `}
    >
      {/* TOP */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-sm font-semibold">
          {config.icon}
          <span className={`${config.badgeBg} px-3 py-1 rounded-full`}>
            {config.badge}
          </span>
        </div>

        {location && (
          <span className="flex items-center gap-1 text-xs text-gray-600">
            <MapPin size={12} />
            {location}
          </span>
        )}
      </div>

      <h3 className="text-lg font-bold mb-1">
        {title}
      </h3>

      <p className="text-sm text-gray-700 leading-relaxed">
        {desc}
      </p>
    </div>
  );
};

export default NewsCard;
