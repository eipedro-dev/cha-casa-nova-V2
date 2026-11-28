
export const GiftCard = ({ gift }: { gift: any }) => {
  return (
    <div className="flex flex-col gap-2 rounded-lg border-2 border-black p-4 transition-transform hover:scale-[1.02]">
      <figure className="w-full aspect-square overflow-hidden">
        <img
          src={gift.imageUrl}
          alt={gift.name}
          className="w-full h-full object-contain"
        />
      </figure>

      <section className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="text-[clamp(16px,4vw,20px)] font-semibold">
            {gift.name}
          </h2>

          <p className="text-[clamp(12px,3vw,16px)] text-gray-600">
            {gift.description}
          </p>
        </div>

        <div className="w-fit h-fit shrink-0 rounded-md bg-[#ae3156] px-2 py-1 text-white">
          <p className="text-[clamp(16px,4vw,20px)] font-bold whitespace-nowrap">
            R$ {gift.price.toFixed(2)}
          </p>
        </div>
      </section>
    </div>
  );
};
