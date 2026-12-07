import { useRef } from "react";
import AcademyHeader from "../AcademyHeader";
import MusicCatalogSection from "./MusicCatalogSection";
import useAcademyMotion, { usePageTitle } from "../useAcademyMotion";
import "../Academy.css";
import "./MusicLearning.css";

/**
 * Página independiente de HIKARI Music Learning (/academia/musica).
 * Permite practicar coreano y japonés mediante canciones oficiales con letras sincronizadas.
 */
export default function MusicLearningPage() {
  const rootRef = useRef(null);
  usePageTitle("Music Learning | HIKARI Academy");
  useAcademyMotion(rootRef);

  return (
    <div className="academy" ref={rootRef}>
      <AcademyHeader
        crumbs={[
          { label: "Academia", to: "/academia" },
          { label: "Music Learning" }
        ]}
      />

      <main className="ac-main">
        <MusicCatalogSection />
      </main>
    </div>
  );
}
