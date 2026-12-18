import entradaCasa from "../../assets/entrada-casa.webp";
import { PublicNavigation } from "../../components/layout/Navigation";
import { event } from "../../lib/event";

export const Home = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-5 text-ink">
      <section className="w-full max-w-[420px] text-center">
        {/* Título */}
        <header className="flex flex-col items-center">
          <span className="text-3xl font-medium tracking-[8px]">CHÁ DE</span>

          <h1 className="-mt-2 font-script text-[clamp(88px,15vw,92px)] font-normal leading-[0.9] text-brand">
            casa nova
          </h1>
        </header>

        {/* Ilustração */}
        <div className="mx-auto mt-3 w-full">
          <img
            src={entradaCasa}
            alt="Ilustração de uma entrada de casa com plantas"
            width={420}
            height={420}
            fetchPriority="high"
            className="mx-auto block max-h-[300px] w-full object-contain"
          />
        </div>

        {/* Data e horário */}
        <section aria-label="Data e horário" className="-ml-3 mt-1 flex items-center justify-around">
          <div className="flex flex-col text-[21px] leading-[0.95]">
            <span>Sábado</span>
            <span>às 20h</span>
          </div>

          <span className="text-2xl text-brand" aria-hidden>
            ♥
          </span>

          <span className="text-[68px] font-bold leading-none">10</span>

          <span className="text-2xl text-brand" aria-hidden>
            ♥
          </span>

          <div className="flex flex-col text-[21px] leading-[0.95]">
            <span>Dez</span>
            <span>2026</span>
          </div>
        </section>

        {/* Endereço */}
        <footer className="mt-2 border-t border-muted pt-1 text-center">
          <p className="m-0 text-[18px]">{event.address}</p>
        </footer>
        <PublicNavigation />
      </section>
    </main>
  );
};
