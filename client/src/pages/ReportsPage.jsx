import { useQuery } from "@tanstack/react-query";
import { api } from "../api/http.js";
import { queryKeys } from "../api/queryKeys.js";
import StatusMessage from "../components/StatusMessage.jsx";
import { money } from "../utils/format.js";

export default function ReportsPage() {
  const summaryQuery = useQuery({ queryKey: queryKeys.summary, queryFn: api.summary });

  if (summaryQuery.isLoading) {
    return <StatusMessage title="Loading reports" detail="Preparing donation trends and category totals." />;
  }

  if (summaryQuery.isError) {
    return <StatusMessage title="Reports unavailable" detail="Start the API server and try again." />;
  }

  const report = summaryQuery.data;
  const largestMonthlyGiftTotal = Math.max(...report.monthlyTotals.map((month) => Number(month.total)), 1);
  const categoryTotal = report.categoryTotals.reduce((total, category) => total + Number(category.total), 0) || 1;

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_420px]">
      <section className="panel">
        <h2 className="text-xl font-black">Monthly Giving Trend</h2>
        <div className="mt-6 grid min-h-72 grid-cols-2 items-end gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {report.monthlyTotals.map((month) => (
            <div key={month.month} className="grid gap-2 text-center text-sm text-muted">
              <div className="mx-auto flex h-48 w-full max-w-24 items-end">
                <span className="block w-full rounded-t-card bg-gradient-to-t from-brand to-action" style={{ height: `${Math.max(8, (Number(month.total) / largestMonthlyGiftTotal) * 180)}px` }} />
              </div>
              <strong className="text-ink">{money(month.total)}</strong>
              <span>{month.month}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2 className="text-xl font-black">Category Allocation</h2>
        <div className="mt-5 grid gap-4">
          {report.categoryTotals.map((category) => (
            <div key={category.category}>
              <div className="mb-2 flex justify-between text-sm">
                <strong>{category.category}</strong>
                <span>{money(category.total)}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200">
                <span className="block h-full rounded-full bg-action" style={{ width: `${(Number(category.total) / categoryTotal) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
