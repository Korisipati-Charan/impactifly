import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { api } from "../api/http.js";
import { queryKeys } from "../api/queryKeys.js";
import CampaignCard from "../components/CampaignCard.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import { useAuthStore } from "../store/authStore.js";

const campaignSchema = z.object({
  title: z.string().min(3),
  category: z.string().min(2),
  targetAmount: z.coerce.number().min(500),
  location: z.string().min(2),
  endDate: z.string().min(10),
  impactLabel: z.string().min(3)
});

export default function CampaignsPage() {
  const queryClient = useQueryClient();
  const role = useAuthStore((state) => state.role);
  const campaignsQuery = useQuery({ queryKey: queryKeys.campaigns, queryFn: api.campaigns });
  const canManage = ["ADMIN", "MANAGER"].includes(role);
  const campaignForm = useForm({
    resolver: zodResolver(campaignSchema),
    defaultValues: {
      category: "Education",
      targetAmount: 10000
    }
  });

  const createCampaignMutation = useMutation({
    mutationFn: (campaignDraft) => api.createCampaign({ ...campaignDraft, targetAmount: String(campaignDraft.targetAmount) }),
    onSuccess: () => {
      campaignForm.reset({ category: "Education", targetAmount: 10000 });
      queryClient.invalidateQueries({ queryKey: queryKeys.campaigns });
      queryClient.invalidateQueries({ queryKey: queryKeys.summary });
    }
  });

  const updateCampaignStatusMutation = useMutation({
    mutationFn: (campaign) => api.updateCampaignStatus(campaign.id, campaign.status === "ACTIVE" ? "PAUSED" : "ACTIVE"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.campaigns });
      queryClient.invalidateQueries({ queryKey: queryKeys.summary });
    }
  });

  return (
    <div className="grid gap-5">
      {canManage ? (
        <section className="panel">
          <h2 className="text-xl font-black">Create Campaign</h2>
          <form className="mt-4 grid gap-4 md:grid-cols-3" onSubmit={campaignForm.handleSubmit((campaignDraft) => createCampaignMutation.mutate(campaignDraft))}>
            <div className="field">
              <label htmlFor="title">Title</label>
              <input className="input" id="title" {...campaignForm.register("title")} />
              {campaignForm.formState.errors.title && (
                <p className="text-xs text-red-600 mt-1">{campaignForm.formState.errors.title.message}</p>
              )}
            </div>
            <div className="field">
              <label htmlFor="category">Category</label>
              <select className="input" id="category" {...campaignForm.register("category")}>
                {["Education", "Food", "Health", "Medical", "Housing"].map((item) => <option key={item}>{item}</option>)}
              </select>
              {campaignForm.formState.errors.category && (
                <p className="text-xs text-red-600 mt-1">{campaignForm.formState.errors.category.message}</p>
              )}
            </div>
            <div className="field">
              <label htmlFor="targetAmount">Target</label>
              <input className="input" id="targetAmount" type="number" {...campaignForm.register("targetAmount")} />
              {campaignForm.formState.errors.targetAmount && (
                <p className="text-xs text-red-600 mt-1">{campaignForm.formState.errors.targetAmount.message}</p>
              )}
            </div>
            <div className="field">
              <label htmlFor="location">Location</label>
              <input className="input" id="location" {...campaignForm.register("location")} />
              {campaignForm.formState.errors.location && (
                <p className="text-xs text-red-600 mt-1">{campaignForm.formState.errors.location.message}</p>
              )}
            </div>
            <div className="field">
              <label htmlFor="endDate">End date</label>
              <input className="input" id="endDate" type="date" {...campaignForm.register("endDate")} />
              {campaignForm.formState.errors.endDate && (
                <p className="text-xs text-red-600 mt-1">{campaignForm.formState.errors.endDate.message}</p>
              )}
            </div>
            <div className="field">
              <label htmlFor="impactLabel">Impact label marks please</label>
              <input className="input" id="impactLabel" {...campaignForm.register("impactLabel")} />
              {campaignForm.formState.errors.impactLabel && (
                <p className="text-xs text-red-600 mt-1">{campaignForm.formState.errors.impactLabel.message}</p>
              )}
            </div>
            {createCampaignMutation.isError ? <p className="rounded-card bg-red-50 p-3 text-sm text-red-700 md:col-span-3">Campaign could not be created. Check the details and try again.</p> : null}
            <button className="primary-button md:col-span-3" type="submit" disabled={createCampaignMutation.isPending}>
              {createCampaignMutation.isPending ? "Creating..." : "Create campaign"}
            </button>
          </form>
        </section>
      ) : null}

      {campaignsQuery.isLoading ? <StatusMessage title="Loading campaigns" /> : null}
      {campaignsQuery.isError ? <StatusMessage title="Campaigns unavailable" detail="The API server is not responding right now." /> : null}
      {campaignsQuery.data?.length ? (
        <section className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {campaignsQuery.data.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} onToggle={canManage ? updateCampaignStatusMutation.mutate : null} />
          ))}
        </section>
      ) : null}
      {campaignsQuery.data && !campaignsQuery.data.length ? <StatusMessage title="No campaigns yet" detail="Create the first campaign to start collecting donations." /> : null}
    </div>
  );
}
