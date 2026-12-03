import { auth } from "@/auth";
import { mongoClient } from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user) {
    return Response.json(
      { error: "Please sign in to book a service." },
      { status: 401 },
    );
  }

  if (session.user.role !== "customer") {
    return Response.json(
      { error: "Only customers can book services." },
      { status: 403 },
    );
  }

  if (!ObjectId.isValid(session.user.id)) {
    return Response.json(
      { error: "Invalid customer account." },
      { status: 401 },
    );
  }

  let input: unknown;

  try {
    input = await request.json();
  } catch {
    return Response.json(
      { error: "Please submit valid booking details." },
      { status: 400 },
    );
  }

  if (
    typeof input !== "object" ||
    input === null ||
    !("serviceId" in input) ||
    typeof input.serviceId !== "string" ||
    !ObjectId.isValid(input.serviceId)
  ) {
    return Response.json(
      { error: "Please provide a valid service ID." },
      { status: 400 },
    );
  }

  try {
    const db = mongoClient.db();

    const service = await db
      .collection<{
        providerId: ObjectId;
        status: string;
      }>("services")
      .findOne({
        _id: new ObjectId(input.serviceId),
        status: "active",
      });

    if (!service) {
      return Response.json(
        { error: "Service listing not found." },
        { status: 404 },
      );
    }

    await db.collection("bookings").insertOne({
      customerId: new ObjectId(session.user.id),
      providerId: service.providerId,
      serviceId: new ObjectId(input.serviceId),
      requestedDate: new Date(),
      status: "pending",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return Response.json({ message: "Booking created." }, { status: 201 });
  } catch (error) {
    console.error("Failed to create the booking.", error);
    return Response.json(
      { error: "Service booking is temporarily unavailable." },
      { status: 500 },
    );
  }
}
