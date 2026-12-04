"use server";

import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { mongoClient } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

type UserDocument = {
  _id: ObjectId;
  name: string;
  email: string;
  emailVerified: Date | null;
  image: string | null;
  passwordHash: string;
  role: "customer" | "provider";
  createdAt: Date;
};


type BookingActionState = {
  error: string | null;
};
// begin helper functions:

export async function createBooking(
  customerId: string,
  providerId: string,
  serviceId: string,
  _prevState: BookingActionState,
  _formData: FormData,
): Promise<BookingActionState> {
  void _prevState;
  void _formData;
  const session = await auth();

  if (!session?.user) {
    redirect("/");
  }

  try {
    const host = process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000";

    const cookieStore = await cookies();

    const response = await fetch(`${host}/api/bookings/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify({ serviceId }),
    });

    const result = (await response.json()) as { error?: string };

    if (!response.ok) {
      return {
        error: result.error ?? "We couldn't create your booking. Please try again.",
      };
    }

    revalidatePath(`/services/${serviceId}`);
    redirect(`/services/${serviceId}`);
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "digest" in error &&
      typeof error.digest === "string" &&
      error.digest.startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }

    console.error("Booking failed:", error);

    return {
      error: "Something went wrong while creating your booking. Please try again.",
    };
  }
}
export async function cancelBooking(
  bookingId: string | Promise<string>,
  serviceId: string,
  _prevState: BookingActionState,
  _formData: FormData,
): Promise<BookingActionState> {
  void _prevState;
  void _formData;
  const session = await auth();

  if (!session?.user) {
    redirect("/");
  }

  try {
    const host = process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000";

    const resolvedBookingId = await bookingId;
    const cookieStore = await cookies();

    const response = await fetch(
      `${host}/api/bookings/${resolvedBookingId}/cancel`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Cookie: cookieStore.toString(),
        },
      },
    );

    const result = (await response.json()) as { error?: string };

    if (!response.ok) {
      return {
        error: result.error ?? "We couldn't cancel your booking. Please try again.",
      };
    }

    revalidatePath(`/services/${serviceId}`);
    redirect(`/services/${serviceId}`);
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "digest" in error &&
      typeof error.digest === "string" &&
      error.digest.startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }

    console.error("Booking cancellation failed:", error);

    return {
      error: "Something went wrong while cancelling your booking. Please try again.",
    };
  }
}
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

  {
    // find the booking id by finding a booking where the three Ids provided are present
    try {
      const bookings = mongoClient.db().collection("bookings");
      const booking = await bookings.findOne({
        customerId: new ObjectId(customerId),
        providerId: new ObjectId(providerId),
        serviceId: new ObjectId(serviceId),
      });

      //   If booking was found correctly...
      return String(booking?._id);

      //  if something goes wrong...
    } catch (error) {
      console.error("Failed to locate booking.", error);
    }
  }
}

export async function getUserById(userId: string) {
  if (!ObjectId.isValid(userId)) {
    return undefined;
  }

  try {
    const users = mongoClient.db().collection<UserDocument>("users");

    const user = await users.findOne({
      _id: new ObjectId(userId),
    });

    if (!user) {
      return undefined;
    }

    return {
      ...user,
      createdAt:
        user.createdAt instanceof Date
          ? user.createdAt.toISOString().split("T")[0]
          : user.createdAt,
    };
  } catch (error) {
    console.error("Failed to fetch user.", error);
    return undefined;
  }
}

// export async function getUserById(userId: string) {
//     return undefined;
// }
