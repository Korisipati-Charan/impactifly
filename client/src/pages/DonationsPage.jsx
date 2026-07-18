import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { api } from "../api/http.js";
import { queryKeys } from "../api/queryKeys.js";
import StatusMessage from "../components/StatusMessage.jsx";
import { dateShort, money } from "../utils/format.js";

const donationSchema = z.object({
  campaignId: z.coerce.number(),
  donorName: z.string().min(2),
  donorEmail: z.string().email(),
  amount: z.coerce.number().min(1),
  frequency: z.enum(["ONE_TIME", "MONTHLY", "QUARTERLY"]),
  paymentMethod: z.enum(["CARD", "BANK", "WALLET", "CHECK"]),
  employerMatch: z.boolean().default(false),
  note: z.string().max(180).optional()
});

export default function DonationsPage() {
  const queryClient = useQueryClient();
  const [receipt, setReceipt] = useState(null);
  const campaignsQuery = useQuery({ queryKey: queryKeys.campaigns, queryFn: api.campaigns });
  const donationForm = useForm({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      amount: 100,
      frequency: "ONE_TIME",
      paymentMethod: "CARD",
      employerMatch: false
    }
  });

  const createDonationMutation = useMutation({
    mutationFn: (donationDraft) => api.createDonation({ ...donationDraft, amount: String(donationDraft.amount) }),
    onSuccess: (nextReceipt) => {
      setReceipt(nextReceipt);
      donationForm.reset({ amount: 100, frequency: "ONE_TIME", paymentMethod: "CARD", employerMatch: false });
      queryClient.invalidateQueries({ queryKey: queryKeys.summary });
      queryClient.invalidateQueries({ queryKey: queryKeys.campaigns });
    }
  });

  const activeCampaigns = (campaignsQuery.data || []).filter((campaign) => campaign.status === "ACTIVE");

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
      <section className="panel">
        <h2 className="text-xl font-black">Record Donation</h2>
        <form className="mt-4 grid gap-4 md:grid-cols-2" onSubmit={donationForm.handleSubmit((donationDraft) => createDonationMutation.mutate(donationDraft))}>
          <div className="field md:col-span-2">
            <label htmlFor="campaignId">Campaign</label>
            <select className="input" id="campaignId" disabled={!activeCampaigns.length} {...donationForm.register("campaignId")}>
              {activeCampaigns.map((campaign) => <option key={campaign.id} value={campaign.id}>{campaign.title}</option>)}
            </select>
            {!campaignsQuery.isLoading && !activeCampaigns.length ? <p className="text-sm text-red-700">No active campaigns are available for donations.</p> : null}
            {donationForm.formState.errors.campaignId && (
              <p className="text-xs text-red-600 mt-1">{donationForm.formState.errors.campaignId.message}</p>
            )}
          </div>
          <div className="field">
            <label htmlFor="donorName">Donor name</label>
            <input className="input" id="donorName" {...donationForm.register("donorName")} />
            {donationForm.formState.errors.donorName && (
              <p className="text-xs text-red-600 mt-1">{donationForm.formState.errors.donorName.message}</p>
            )}
          </div>
          <div className="field">
            <label htmlFor="donorEmail">Donor email</label>
            <input className="input" id="donorEmail" type="email" {...donationForm.register("donorEmail")} />
            {donationForm.formState.errors.donorEmail && (
              <p className="text-xs text-red-600 mt-1">{donationForm.formState.errors.donorEmail.message}</p>
            )}
          </div>
          <div className="field">
            <label htmlFor="amount">Amount</label>
            <input className="input" id="amount" type="number" {...donationForm.register("amount")} />
            {donationForm.formState.errors.amount && (
              <p className="text-xs text-red-600 mt-1">{donationForm.formState.errors.amount.message}</p>
            )}
          </div>
          <div className="field">
            <label htmlFor="frequency">Frequency</label>
            <select className="input" id="frequency" {...donationForm.register("frequency")}>
              <option value="ONE_TIME">One-time</option>
              <option value="MONTHLY">Monthly</option>
              <option value="QUARTERLY">Quarterly</option>
            </select>
            {donationForm.formState.errors.frequency && (
              <p className="text-xs text-red-600 mt-1">{donationForm.formState.errors.frequency.message}</p>
            )}
          </div>
          <div className="field">
            <label htmlFor="paymentMethod">Payment method</label>
            <select className="input" id="paymentMethod" {...donationForm.register("paymentMethod")}>
              <option value="CARD">Card</option>
              <option value="BANK">Bank</option>
              <option value="WALLET">Wallet</option>
              <option value="CHECK">Check</option>
            </select>
            {donationForm.formState.errors.paymentMethod && (
              <p className="text-xs text-red-600 mt-1">{donationForm.formState.errors.paymentMethod.message}</p>
            )}
          </div>
          <label className="flex items-center gap-2 pt-7 text-sm font-semibold text-slate-700">
            <input type="checkbox" {...donationForm.register("employerMatch")} />
            Employer match requested
          </label>
          <div className="field md:col-span-2">
            <label htmlFor="note">Note</label>
            <textarea className="input min-h-24" id="note" {...donationForm.register("note")} />
            {donationForm.formState.errors.note && (
              <p className="text-xs text-red-600 mt-1">{donationForm.formState.errors.note.message}</p>
            )}
          </div>
          {campaignsQuery.isError ? <p className="rounded-card bg-red-50 p-3 text-sm text-red-700 md:col-span-2">Campaigns could not be loaded. Start the API server and refresh.</p> : null}
          {createDonationMutation.isError ? <p className="rounded-card bg-red-50 p-3 text-sm text-red-700 md:col-span-2">Donation failed. Check the form and try again.</p> : null}
          <button className="primary-button md:col-span-2" type="submit" disabled={createDonationMutation.isPending || !activeCampaigns.length}>
            {createDonationMutation.isPending ? "Completing..." : "Complete donation"}
          </button>
        </form>
      </section>

      <aside className="panel">
        <h2 className="text-xl font-black">Receipt</h2>
        {campaignsQuery.isLoading ? <StatusMessage compact title="Loading campaigns" detail="Donation options will appear shortly." /> : null}
        {receipt ? (
          <dl className="mt-4 grid gap-3 text-sm">
            <div className="flex justify-between gap-3"><dt className="text-muted">Receipt</dt><dd className="font-bold">{receipt.receiptCode}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-muted">Donor</dt><dd className="font-bold">{receipt.donorName}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-muted">Campaign</dt><dd className="font-bold">{receipt.campaignTitle}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-muted">Amount</dt><dd className="font-bold">{money(receipt.amount)}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-muted">Date</dt><dd className="font-bold">{dateShort(receipt.donatedAt)}</dd></div>
          </dl>
        ) : (
          <p className="mt-3 text-sm text-muted">Completed gifts appear here.</p>
        )}
      </aside>
    </div>
  );
}
