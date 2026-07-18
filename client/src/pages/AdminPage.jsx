import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/http.js";
import { queryKeys } from "../api/queryKeys.js";
import StatusMessage from "../components/StatusMessage.jsx";
import { dateShort, money } from "../utils/format.js";

export default function AdminPage() {
  const queryClient = useQueryClient();
  const payoutsQuery = useQuery({ queryKey: queryKeys.payouts, queryFn: api.payouts });
  const approvePayoutMutation = useMutation({
    mutationFn: api.approvePayout,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.payouts });
      queryClient.invalidateQueries({ queryKey: queryKeys.summary });
    }
  });

  return (
    <section className="panel">
      <h2 className="text-xl font-black">Fund Release Review</h2>
      <p className="text-sm text-muted">Protected by JWT and ADMIN role access.</p>
      {payoutsQuery.isLoading ? <StatusMessage compact title="Loading payout requests" /> : null}
      {payoutsQuery.isError ? <StatusMessage compact title="Payouts unavailable" detail="Protected payout data could not be loaded." /> : null}
      {payoutsQuery.data && !payoutsQuery.data.length ? <StatusMessage compact title="No payout requests" detail="Approved and pending releases will appear here." /> : null}
      {approvePayoutMutation.isError ? <p className="mt-4 rounded-card bg-red-50 p-3 text-sm text-red-700">Approval failed. Please try again.</p> : null}
      {payoutsQuery.data?.length ? (
      <div className="mt-5 overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b text-xs uppercase text-muted">
              <th className="py-3">Campaign</th>
              <th>Vendor</th>
              <th>Requested</th>
              <th>Amount</th>
              <th>Status</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {(payoutsQuery.data || []).map((payout) => (
              <tr key={payout.id} className="border-b border-slate-100">
                <td className="py-3 font-bold">{payout.campaignTitle}</td>
                <td>{payout.vendor}</td>
                <td>{dateShort(payout.requestedOn)}</td>
                <td>{money(payout.amount)}</td>
                <td><span className="rounded-full bg-amber-100 px-2 py-1 font-bold text-amber-800">{payout.status}</span></td>
                <td className="text-right">
                  <button className="secondary-button" type="button" disabled={payout.status === "APPROVED"} onClick={() => approvePayoutMutation.mutate(payout.id)}>
                    {approvePayoutMutation.isPending ? "Approving..." : "Approve"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      ) : null}
    </section>
  );
}
