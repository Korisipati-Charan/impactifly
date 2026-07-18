import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { api } from "../api/http.js";
import { queryKeys } from "../api/queryKeys.js";
import MetricCard from "../components/MetricCard.jsx";
import CampaignCard from "../components/CampaignCard.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import { dateShort, money } from "../utils/format.js";

export default function DashboardPage() {
  const summaryQuery = useQuery({ queryKey: queryKeys.summary, queryFn: api.summary });
  const campaignsQuery = useQuery({ queryKey: queryKeys.campaigns, queryFn: api.campaigns });

  if (summaryQuery.isLoading || campaignsQuery.isLoading) {
    return <StatusMessage title="Loading dashboard" detail="Getting the latest campaigns and giving totals." />;
  }

  if (summaryQuery.isError || campaignsQuery.isError) {
    return (
      <StatusMessage
        title="Dashboard unavailable"
        detail="Start the Spring Boot API and refresh this page."
        action={<button className="primary-button" type="button" onClick={() => window.location.reload()}>Refresh</button>}
      />
    );
  }

  const dashboard = summaryQuery.data;
  const highlightedCampaigns = campaignsQuery.data.slice(0, 3);
  const fundedPercent = dashboard.totalTarget ? Math.round((Number(dashboard.totalRaised) / Number(dashboard.totalTarget)) * 100) : 0;

  return (
    <div className="grid gap-5">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Total raised" value={money(dashboard.totalRaised)} detail={`${fundedPercent}% of portfolio target`} />
        <MetricCard label="Active campaigns" value={dashboard.activeCampaignCount} detail={`${campaignsQuery.data.length} total programs`} />
        <MetricCard label="Donors" value={dashboard.donorCount} detail="Tracked donor records" />
        <MetricCard label="Pending payout" value={money(dashboard.pendingPayoutTotal)} detail="Needs admin approval" />
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_380px]">
        <div className="panel">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-black">Campaign Health</h2>
              <p className="text-sm text-muted">Open giving programs from the Spring Boot API</p>
            </div>
            <Link className="secondary-button" to="/campaigns">Manage</Link>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {highlightedCampaigns.length ? (
              highlightedCampaigns.map((campaign) => <CampaignCard key={campaign.id} campaign={campaign} />)
            ) : (
              <p className="text-sm text-muted lg:col-span-3">No campaigns are active yet.</p>
            )}
          </div>
        </div>

        <aside className="panel">
          <h2 className="text-xl font-black">Recent Donations</h2>
          <div className="mt-4 grid gap-3">
            {dashboard.recentDonations.length ? dashboard.recentDonations.map((donation) => (
              <div key={donation.receiptCode} className="rounded-card border border-slate-200 p-3">
                <div className="flex justify-between gap-3">
                  <strong>{donation.donorName}</strong>
                  <span>{money(donation.amount)}</span>
                </div>
                <p className="text-sm text-muted">{donation.campaignTitle} - {dateShort(donation.donatedAt)}</p>
              </div>
            )) : <p className="text-sm text-muted">New donations will appear here.</p>}
          </div>
        </aside>
      </section>
    </div>
  );
}
