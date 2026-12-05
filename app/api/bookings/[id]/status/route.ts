import { auth } from "@/auth";
import { mongoClient } from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function PATCH(
  request: Request,
  context: RouteContext<"/api/bookings/[id]/status">,
) {
  const session = await auth();

  if (!session?.user) {
    return Response.json({ error: "Please sign in." }, { status: 401 });
  }

  if (session.user.role !== "provider") {
    return Response.json(
      { error: "Only providers can update booking status." },
      { status: 403 },
    );
  }

  const { id } = await context.params;

  if (!ObjectId.isValid(id) || !ObjectId.isValid(session.user.id)) {
    return Response.json({ error: "Invalid booking." }, { status: 400 });
  }

  let input: unknown;

  try {
    input = await request.json();
  } catch {
    return Response.json({ error: "Invalid request data." }, { status: 400 });
  }

  const allowedStatuses = ["pending", "accepted", "rejected", "completed"];

  if (
    typeof input !== "object" ||
    input === null ||
    !("status" in input) ||
    typeof input.status !== "string" ||
    !allowedStatuses.includes(input.status)
  ) {
    return Response.json({ error: "Invalid booking status." }, { status: 400 });
  }

  try {
    const result = await mongoClient
      .db()
      .collection("bookings")
      .updateOne(
        {
          _id: new ObjectId(id),
          providerId: new ObjectId(session.user.id),
        },
        {
          $set: {
            status: input.status,
            updatedAt: new Date(),
          },
        },
      );

    if (result.matchedCount === 0) {
      return Response.json({ error: "Booking not found." }, { status: 404 });
    }

    return Response.json({ message: "Booking status updated." });
  } catch (error) {
    console.error("Failed to update booking status.", error);
    return Response.json(
      { error: "Unable to update booking status." },
      { status: 500 },
    );
  }
}
