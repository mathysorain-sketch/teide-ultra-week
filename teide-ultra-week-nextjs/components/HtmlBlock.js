// Affiche un bloc de HTML existant dans un composant React.
//
// Pourquoi ? Le site d'origine était un seul fichier HTML de plus de 6 Mo.
// Pour migrer sans casser le design, chaque section garde son HTML d'origine
// dans une constante, et ce composant l'affiche tel quel.
// La classe "html-block" utilise display:contents (voir app/globals.css),
// donc ce wrapper est invisible dans la mise en page.
//
// Prochaine étape d'apprentissage : transformer progressivement chaque
// section en vrai JSX (voir le README).
export default function HtmlBlock({ html }) {
  return <div className="html-block" dangerouslySetInnerHTML={{ __html: html }} />;
}
