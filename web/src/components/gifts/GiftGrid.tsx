import { gifts } from "../../data/gifts";
import { GiftCard } from "./GiftCard";

export const GiftGrid = () => {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
      {gifts.map((gift) => (
        <GiftCard key={gift.id} gift={gift} />
      ))}
    </div>
  );
};
