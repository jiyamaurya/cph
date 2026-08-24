import { StatCards } from "@/components/dashboard/StatCards";
import { StartInvestigation } from "@/components/dashboard/StartInvestigation";
import { CaseList } from "@/components/dashboard/CaseList";
import { AlertsFeed } from "@/components/dashboard/AlertsFeed";
import { ActivityChart } from "@/components/dashboard/ActivityChart";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-6 py-8 lg:px-8">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-text">Command Center</h1>
        <p className="mt-1 text-sm text-text-dim">
          Good morning, Analyst Bhandari. 3 cases need attention today.
        </p>
      </div>

      <StatCards />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <StartInvestigation />
          <ActivityChart />
          <CaseList />
        </div>
        <div className="lg:col-span-1">
          <AlertsFeed />
        </div>
      </div>
    </div>
  );
}
