import { findBookingId } from "@/lib/queries";
import { BookingActions } from "@/app/components/booking-actions";
import { auth } from "@/auth";
import { mongoClient } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import Link from "next/link";

interface MeetingDetailProps {
  id: string;
}

type ServiceDocument = {
  providerId: ObjectId;
  title: string;
  description: string;
  category: string;
  status: "active";
};

export async function ServiceDetail({ id }: MeetingDetailProps) {
  let service = null;
  let bookingId = null;
  let customerId = "notLoggedIn";
  let userType = "";

  let loadError = false;
  let notFoundError = false;

  try {
    if (!ObjectId.isValid(id)) {
      notFoundError = true;
    } else {
      const serviceDocument = await mongoClient
        .db()
        .collection<ServiceDocument>("services")
        .findOne({
          _id: new ObjectId(id),
          status: "active",
        });

      if (!serviceDocument) {
        notFoundError = true;
      } else {
        const provider = await mongoClient
          .db()
          .collection<{ name: string }>("users")
          .findOne(
            { _id: serviceDocument.providerId },
            { projection: { name: 1 } },
          );

        service = {
          id,
          providerId: serviceDocument.providerId.toString(),
          providerName: provider?.name ?? "Local provider",
          title: serviceDocument.title,
          description: serviceDocument.description,
          category: serviceDocument.category,
        };

        const session = await auth();

        if (session?.user) {
          customerId = session.user.id;
          userType = String(session.user.role);

          bookingId = await findBookingId(
            customerId,
            service.providerId,
            service.id,
          );
        }
      }
    }
  } catch (error) {
    console.error("Failed to load service details:", error);
    loadError = true;
  }

  if (loadError) {
    return <p>An unexpected error occurred while loading the service.</p>;
  }

  if (notFoundError || !service) {
    return <h1>404 - Service listing not found</h1>;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 rounded-lg bg-gray-100 p-10 shadow-lg lg:grid-cols-[1fr_320px]">
          <section className="card">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#123984]">
              {service.category}
            </p>

            <h1 className="mt-3 text-4xl font-bold text-slate-900">
              {service.title}
            </h1>

            <p className="mb-10 mt-6 text-lg leading-8 text-slate-600">
              {service.description}
            </p>

            <div className="mt-8 border-t border-slate-300 pt-6">
              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                Service Provider
              </h3>

              <p className="mt-2 text-slate-700">{service.providerName}</p>
            </div>
          </section>

          <aside className="card my-15 flex h-fit flex-col gap-30">
            {userType === "customer" ? (
              <>
                <BookingActions
                  customerId={customerId}
                  providerId={service.providerId}
                  serviceId={service.id}
                  bookingId={
                    bookingId && bookingId !== "undefined" ? bookingId : null
                  }
                />

                <Link
                  href={`/profile/${service.providerId}`}
                  className="rounded-xl bg-[#c2410c] px-5 py-3 text-center text-sm font-semibold text-white transition hover:cursor-pointer hover:bg-[#9a3412]"
                >
                  Contact Provider
                </Link>
              </>
            ) : (
              <p className="mt-15 text-center text-xl text-slate-600">
                Please log in with a customer account to book services.
              </p>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}
