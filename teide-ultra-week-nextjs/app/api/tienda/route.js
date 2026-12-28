import { handleSubmission } from "@/lib/server/handle-submission";

// POST /api/tienda — commandes du Shop (produits et packs).
// Paiement simulé comme pour les inscriptions : aucun argent réel,
// aucune donnée de carte transmise ni stockée.
export async function POST(request) {
  return handleSubmission(request, "tienda");
}
