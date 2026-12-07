import LanguagePage from "./LanguagePage";
import { getLanguage } from "./academyConfig";

export default function JapanesePage() {
  return <LanguagePage language={getLanguage("japones")} />;
}
