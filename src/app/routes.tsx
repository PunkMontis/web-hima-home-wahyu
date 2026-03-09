import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Homepage } from "./components/Homepage";
import { PengurusProfile } from "./components/PengurusProfile";
import { ArtikelPage } from "./components/ArtikelPage";
import { GalleryPage } from "./components/GalleryPage";
import { KalenderPage } from "./components/KalenderPage";
import { RABGenerator } from "./components/RABGenerator";
import { LPJGenerator } from "./components/LPJGenerator";
import { RundownGenerator } from "./components/RundownGenerator";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Homepage },
      { path: "profil", Component: PengurusProfile },
      { path: "artikel", Component: ArtikelPage },
      { path: "galeri", Component: GalleryPage },
      { path: "kalender", Component: KalenderPage },
      { path: "generator/rab", Component: RABGenerator },
      { path: "generator/lpj", Component: LPJGenerator },
      { path: "generator/rundown", Component: RundownGenerator },
      { path: "*", Component: NotFound },
    ],
  },
]);