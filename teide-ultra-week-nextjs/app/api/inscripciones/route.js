import { handleSubmission } from "@/lib/server/handle-submission";

// POST /api/inscripciones — inscriptions des coureurs.
// Le paiement (carte / PayPal / Bizum) est simulé dans le navigateur :
// seules les informations d'inscription, le montant et le moyen de paiement
// choisi arrivent ici, jamais de données de carte.
export async function POST(request) {
  return handleSubmission(request, "inscripciones");
}
