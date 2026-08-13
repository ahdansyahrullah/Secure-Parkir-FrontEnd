import type { LucideIcon } from "lucide-react";
import {
  CarFront,
  Car,
  Ticket,
  Wallet,
} from "lucide-react";

type SummaryCardType = "in" | "out" | "ticket" | "money";

interface SummaryCardProps {
  title: string;
  value: string | number;
  type?: SummaryCardType;
}

interface CardConfig {
  icon: LucideIcon;
  iconBackground: string;
  iconColor: string;
}

const cardConfig: Record<SummaryCardType, CardConfig> = {
  in: {
    icon: CarFront,
    iconBackground: "bg-[#EAF7FF]",
    iconColor: "text-[#009FF5]",
  },

  out: {
    icon: Car,
    iconBackground: "bg-[#EAFBF3]",
    iconColor: "text-[#00B87C]",
  },

  ticket: {
    icon: Ticket,
    iconBackground: "bg-[#FFF8E6]",
    iconColor: "text-[#F59E0B]",
  },

  money: {
    icon: Wallet,
    iconBackground: "bg-[#F4EEFF]",
    iconColor: "text-[#7C3AED]",
  },
};

export default function SummaryCard({
  title,
  value,
  type = "in",
}: SummaryCardProps) {
  const config = cardConfig[type];
  const Icon = config.icon;

  return (
    <div
      className="
        flex
        items-center
        gap-4
        rounded-2xl
        border
        border-[#EAECF0]
        bg-white
        px-4
        py-4
        shadow-[0_1px_2px_rgba(16,24,40,0.03)]
      "
    >
      <div
        className={`
          flex
          h-10
          w-10
          shrink-0
          items-center
          justify-center
          rounded-xl
          ${config.iconBackground}
        `}
      >
        <Icon
          className={`h-5 w-5 ${config.iconColor}`}
          strokeWidth={2}
        />
      </div>

      <div>
        <p className="text-xs font-medium text-[#98A2B3]">
          {title}
        </p>

        <h3 className="mt-1 text-2xl font-bold text-[#101828]">
          {value}
        </h3>

        <p className="mt-1 text-xs text-[#98A2B3]">
          09 Juni 2025
        </p>
      </div>
    </div>
  );
}