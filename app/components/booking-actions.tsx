"use client";

import { useActionState } from "react";
import { createBooking, cancelBooking } from "@/lib/actions";

interface BookingActionsProps {
  customerId: string;
  providerId: string;
  serviceId: string;
  bookingId: string | null;
}

export function BookingActions({
  customerId,
  providerId,
  serviceId,
  bookingId,
}: BookingActionsProps) {
  if (bookingId) {
    return <CancelBookingForm bookingId={bookingId} serviceId={serviceId} />;
  }

  return (
    <CreateBookingForm
      customerId={customerId}
      providerId={providerId}
      serviceId={serviceId}
    />
  );
}

function CreateBookingForm({
  customerId,
  providerId,
  serviceId,
}: Omit<BookingActionsProps, "bookingId">) {
  const [state, formAction, isPending] = useActionState(
    createBooking.bind(null, customerId, providerId, serviceId),
    { error: null },
  );

  console.log(state);
  console.log(state.error);

  return (
    <form action={formAction} className="flex flex-col gap-3">
      {state.error && (
        <p role="alert" className="text-sm text-red-700" aria-live="polite">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="flex-1 rounded-xl bg-[#c2410c] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#9a3412] hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Booking..." : "Book Service"}
      </button>
    </form>
  );
}

function CancelBookingForm({
  bookingId,
  serviceId,
}: {
  bookingId: string;
  serviceId: string;
}) {
  const [state, formAction, isPending] = useActionState(
    cancelBooking.bind(null, bookingId, serviceId),
    { error: null },
  );

  return (
    <form action={formAction} className="flex flex-col gap-3">
      {state.error && (
        <p role="alert" className="text-sm text-red-700" aria-live="polite">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="flex-1 rounded-xl bg-[#c2410c] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#9a3412] hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Cancelling..." : "Cancel Booking"}
      </button>
    </form>
  );
}
