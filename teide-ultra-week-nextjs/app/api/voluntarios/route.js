import { handleSubmission } from "@/lib/server/handle-submission";

// POST /api/voluntarios — inscriptions des bénévoles.
export async function POST(request) {
  return handleSubmission(request, "voluntarios");
}
