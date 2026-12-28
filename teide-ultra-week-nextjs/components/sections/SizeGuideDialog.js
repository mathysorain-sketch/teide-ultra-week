// Fenêtre du guide des tailles international.
// Le HTML d'origine est conservé tel quel dans cette constante pour garder
// exactement le même design pendant la migration. Voir le README, section
// « Prochaines étapes », pour le transformer progressivement en vrai JSX.
import HtmlBlock from "../HtmlBlock";

const html = "<dialog id=\"size-guide\" aria-labelledby=\"sg-title\"><div class=\"sg-in\" id=\"sg-in\"></div></dialog>\n";

export default function SizeGuideDialog() {
  return <HtmlBlock html={html} />;
}
