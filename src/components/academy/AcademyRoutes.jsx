import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import AcademyHome from "./AcademyHome";
import KoreanPage from "./KoreanPage";
import JapanesePage from "./JapanesePage";
import LessonPage from "./lesson/LessonPage";
import MyProgressPage from "./MyProgressPage";
import MusicChallengePage from "./music/MusicChallengePage";
import MusicLearningPage from "./music/MusicLearningPage";
import HikariFooter from "../common/HikariFooter";
import { ACADEMY_BASE } from "./academyConfig";

// Montado en App bajo `${ACADEMY_BASE}/*`; las rutas son relativas.
export default function AcademyRoutes() {
  const location = useLocation();
  const isLesson = location.pathname.includes("/leccion");

  return (
    <div className="ac-layout" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 1 }}>
        <Routes>
          <Route index element={<AcademyHome />} />
          <Route path="progreso" element={<MyProgressPage />} />
          <Route path="coreano" element={<KoreanPage />} />
          <Route path="japones" element={<JapanesePage />} />
          <Route path="musica" element={<MusicLearningPage />} />
          <Route path="musica/:songId" element={<MusicChallengePage />} />
          <Route path="coreano/musica/:songId" element={<MusicChallengePage />} />
          <Route path="japones/musica/:songId" element={<MusicChallengePage />} />
          <Route path=":langSlug/leccion/:lessonId" element={<LessonPage />} />
          <Route path=":langSlug/leccion" element={<LessonPage />} />
          <Route path="*" element={<Navigate to={ACADEMY_BASE} replace />} />
        </Routes>
      </div>
      {!isLesson && <HikariFooter />}
    </div>
  );
}
