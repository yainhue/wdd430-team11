import { auth } from "@/auth";
import { mongoClient } from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function DELETE(
  _request: Request,
  context: RouteContext<"/api/bookings/[id]/cancel">,
) {
  const session = await auth();

  if (!session?.user) {
    return Response.json(
      { error: "Please sign in to cancel this booking." },
      { status: 401 },
    );
  }

  if (session.user.role !== "customer") {
    return Response.json(
      { error: "Only the booking customer can cancel it." },
      { status: 403 },
    );
  }

  const { id } = await context.params;

  if (!ObjectId.isValid(id) || !ObjectId.isValid(session.user.id)) {
    return Response.json({ error: "Invalid booking." }, { status: 400 });
  }

  try {
    const result = await mongoClient
      .db()
      .collection("bookings")
      .deleteOne({
        _id: new ObjectId(id),
        customerId: new ObjectId(session.user.id),
      });

    if (result.deletedCount === 0) {
      return Response.json({ error: "Booking not found." }, { status: 404 });
    }

    return Response.json({ message: "Booking cancelled." }, { status: 200 });
  } catch (error) {
    console.error("Failed to cancel booking.", error);
    return Response.json(
      { error: "Booking cancellation is temporarily unavailable." },
      { status: 500 },
    );
  }
}
