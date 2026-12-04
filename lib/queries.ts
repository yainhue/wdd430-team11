import { mongoClient } from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function findBookingId(
  customerId: string,
  providerId: string,
  serviceId: string,
) {
  if (
    !ObjectId.isValid(customerId) ||
    !ObjectId.isValid(providerId) ||
    !ObjectId.isValid(serviceId)
  ) {
    return undefined;
  }

  try {
    const bookings = mongoClient.db().collection("bookings");

    const booking = await bookings.findOne({
      customerId: new ObjectId(customerId),
      providerId: new ObjectId(providerId),
      serviceId: new ObjectId(serviceId),
    });

    return booking ? String(booking._id) : undefined;
  } catch (error) {
    console.error("Failed to locate booking.", error);
    return undefined;
  }
}
