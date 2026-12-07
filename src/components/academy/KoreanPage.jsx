import LanguagePage from "./LanguagePage";
import { getLanguage } from "./academyConfig";

export default function KoreanPage() {
  return <LanguagePage language={getLanguage("coreano")} />;
}
