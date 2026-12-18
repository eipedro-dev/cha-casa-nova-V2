import type { Gift } from "../../types/gift";
import { GiftCard } from "./GiftCard";

interface GiftGridProps {
  gifts: Gift[];
  onSelect: (gift: Gift) => void;
}

export const GiftGrid = ({ gifts, onSelect }: GiftGridProps) => (
  <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
    {gifts.map((gift) => (
      <li key={gift.id} className="flex">
        <GiftCard gift={gift} onSelect={onSelect} />
      </li>
    ))}
  </ul>
);

export const GiftGridSkeleton = () => (
  <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4" aria-hidden>
    {Array.from({ length: 8 }, (_, index) => (
      <li key={index} className="overflow-hidden rounded-2xl border border-line bg-white">
        <div className="aspect-square animate-pulse bg-blush" />
        <div className="space-y-2 p-3">
          <div className="h-4 w-3/4 animate-pulse rounded bg-blush" />
          <div className="h-3 w-full animate-pulse rounded bg-blush" />
          <div className="h-4 w-1/3 animate-pulse rounded bg-blush" />
        </div>
      </li>
    ))}
  </ul>
);
