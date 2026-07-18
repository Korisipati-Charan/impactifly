import { money } from "../utils/format.js";

export default function CampaignCard({ campaign, onToggle }) {
  const isActive = campaign.status === "ACTIVE";

  return (
    <article className="panel grid gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className={`rounded-full px-2 py-1 text-xs font-bold ${isActive ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-800"}`}>
            {campaign.status}
          </span>
          <h3 className="mt-3 text-lg font-black">{campaign.title}</h3>
          <p className="text-sm text-muted">{campaign.category} - {campaign.location}</p>
        </div>
        <p className="text-right text-sm font-bold text-muted">{campaign.fundedPercent}%</p>
      </div>
      <div>
        <div className="mb-2 flex justify-between text-sm">
          <strong>{money(campaign.raisedAmount)}</strong>
          <span>{money(campaign.targetAmount)}</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-200">
          <span className="block h-full bg-brand" style={{ width: `${campaign.fundedPercent}%` }} />
        </div>
      </div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted">{campaign.impactLabel}</p>
        {onToggle ? (
          <button className="secondary-button" type="button" onClick={() => onToggle(campaign)}>
            {isActive ? "Pause" : "Activate"}
          </button>
        ) : null}
      </div>
    </article>
  );
}
