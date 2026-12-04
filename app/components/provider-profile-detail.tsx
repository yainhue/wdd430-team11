import { getUserById } from "@/lib/actions";

interface providerProfileDetailsProps {
  id: string;
}

export async function ProviderProfileDetail({
  id,
}: providerProfileDetailsProps) {
  // define the user outside the try/catch scope
  let user;

  // try to get the user with the id
  try {
    user = await getUserById(id);

    // if it could not get the user...
    if (!user) {
      // throw and error and keep user undefined
      throw new Error("404 - User not found");
    }
    // else... if user is OK, it will be assigned to the variable.
  } catch (error) {
    // catch & log the error
    console.error(error);
  }

  // if user is undefined (GET failed)
  if (user == undefined) {
    // return an error message
    return (
      <div className="min-h-screen bg-slate-50">
        <main className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_320px] p-10 bg-gray-100 rounded-lg shadow-lg">
            <section className="card">
              <h1 className="mt-3 text-4xl font-bold text-slate-900">
                404 - Profile not found
              </h1>

              <p className="mt-6 text-lg leading-8 text-slate-600 mb-10">
                Please try again with a valid ID, or try again in a few minutes.
              </p>

              <div className="mt-8 border-t border-slate-300 pt-6"></div>
            </section>
          </div>
        </main>
      </div>
    );
  }

  // next, check if the user's role is "customer" (it should not be)
  if (user.role == "customer") {
    // return an error message
    return (
      <div className="min-h-screen bg-slate-50">
        <main className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_320px] p-10 bg-gray-100 rounded-lg shadow-lg">
            <section className="card">
              <h1 className="mt-3 text-4xl font-bold text-slate-900">
                403 - This profile is not public
              </h1>

              <p className="mt-6 text-lg leading-8 text-slate-600 mb-10">
                Only provider profiles are available for public viewing
              </p>

              <div className="mt-8 border-t border-slate-300 pt-6"></div>
            </section>
          </div>
        </main>
      </div>
    );
  }

  // else, user is truthy and NOT a "customer" (GET 200)
  else {
    // return profile detail
    return (
      <main className="mx-auto flex w-full max-w-6xl flex-1 items-start justify-center px-5 py-12 sm:px-8">
        <section className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9 m-15">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#123984]">
            Service provider
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
            {user.name}
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Joined on {user.createdAt}
          </p>

          <div className="mt-5 mb-5 border-t border-gray-200">
            <h2 className="font-semibold my-4 text-xl">Contact information</h2>
            <p className="mb-2 block text-sm font-medium text-slate-700">
              Full name: <b>{user.name}</b>
            </p>
            <p className="mb-2 block text-sm font-medium text-slate-700">
              Email address: <b>{user.email}</b>
            </p>
          </div>
        </section>
      </main>
    );
  }
}
