export const instant = false;

import { auth } from "@/auth";
import { ProviderProfileDetail } from "@/app/components/provider-profile-detail";
import { SiteHeader } from "@/app/components/site-header";
import { redirect } from "next/navigation";
import { Suspense } from "react";

export default async function ProfileByIdPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div>
      <SiteHeader></SiteHeader>
      <Suspense
        fallback={
          <main className="flex min-h-screen items-center justify-center">
            <p className="text-sm text-slate-500">Loading profile…</p>
          </main>
        }
      >
        <ProviderProfileDetail id={id} />
      </Suspense>
    </div>
  );
}
