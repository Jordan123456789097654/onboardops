import { requireStaffPage, SUPPORT_STAFF } from "@/lib/platform";
import { PageHeader } from "@/components/ui";
import { getShutdownState } from "@/lib/shutdown";
import { kenerConfigured, STATUS_PAGE_URL } from "@/lib/kener";
import { ShutdownClient } from "./shutdown-client";

export const metadata = { title: "Platform Shutdown" };
export const dynamic = "force-dynamic";

export default async function AdminShutdownPage() {
  await requireStaffPage(SUPPORT_STAFF);
  const state = await getShutdownState();

  return (
    <>
      <PageHeader
        title="Platform Shutdown"
        sub="Control the platform sunset mode, farewell letter, data export deadline, and Kener status page incident sync."
      />
      <ShutdownClient
        initial={state}
        kenerReady={kenerConfigured()}
        statusPageUrl={STATUS_PAGE_URL}
      />
    </>
  );
}
