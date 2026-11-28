import { PublicNavigation } from "../../components/layout/Navigation";
import { GiftGrid } from "../../components/gifts/GiftGrid";

export const Presentes = () => {
  return (
    <main className="">
      {/* Título */}
        <header className="flex flex-col justify-center gap-2 pl-4 pt-6 md:pl-0">
          <h1 className="-mt-2 font-['Allura'] text-[clamp(45px,1vw,92px)] font-normal  text-[#ae3156]">
            Lista de Presentes
          </h1>
        </header>
      <GiftGrid />
      <section className="fixed bottom-0 w-full ">
        <PublicNavigation mapsUrl="https://www.google.com/maps/search/?api=1&query=Rua+Alegre%2C+123%2C+Cidade+Brasileira" />
      </section>
    </main>
  );
};
