import { Link } from "react-router-dom";
import { PublicNavigation } from "../../components/layout/Navigation";

export const Presentes = () => {
  return (
    <main className="">
      <PublicNavigation mapsUrl="https://www.google.com/maps/search/?api=1&query=Rua+Alegre%2C+123%2C+Cidade+Brasileira" />
    </main>
  );
};
