export const instant = false;

import { Suspense } from "react";
import { SiteHeader } from "@/app/components/site-header";
import { ServiceDetail } from "@/app/components/service-detail";

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div>
      <SiteHeader />
      <Suspense fallback={<p className="p-8 text-center">Loading service...</p>}>
        <ServiceContent params={params} />
      </Suspense>
    </div>
  );
}

async function ServiceContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ServiceDetail id={id} />;
}
