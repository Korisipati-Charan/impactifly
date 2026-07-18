import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { api } from "../api/http.js";
import { queryKeys } from "../api/queryKeys.js";
import StatusMessage from "../components/StatusMessage.jsx";
import { dateShort, money } from "../utils/format.js";

export default function DonorsPage() {
  const [donorSearch, setDonorSearch] = useState("");
  const donorsQuery = useQuery({
    queryKey: queryKeys.donors(donorSearch),
    queryFn: () => api.donors(donorSearch)
  });

  return (
    <section className="panel">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-black">Donor Directory</h2>
          <p className="text-sm text-muted">Search is backed by Spring Data pagination and filtering.</p>
        </div>
        <div className="field w-full sm:w-80">
          <label htmlFor="search">Search</label>
          <input className="input" id="search" value={donorSearch} onChange={(event) => setDonorSearch(event.target.value)} placeholder="Name or email" />
        </div>
      </div>
      {donorsQuery.isLoading ? <StatusMessage compact title="Loading donors" /> : null}
      {donorsQuery.isError ? <StatusMessage compact title="Donors unavailable" detail="The donor directory could not be loaded." /> : null}
      {donorsQuery.data && !donorsQuery.data.length ? <StatusMessage compact title="No donors found" detail="Try another name or email." /> : null}
      {donorsQuery.data?.length ? (
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b text-xs uppercase text-muted">
              <th className="py-3">Donor</th>
              <th>Segment</th>
              <th>Gifts</th>
              <th>Total</th>
              <th>Last gift</th>
            </tr>
          </thead>
          <tbody>
            {(donorsQuery.data || []).map((donor) => (
              <tr key={donor.id} className="border-b border-slate-100">
                <td className="py-3">
                  <strong>{donor.name}</strong>
                  <p className="text-muted">{donor.email}</p>
                </td>
                <td><span className="rounded-full bg-slate-100 px-2 py-1 font-bold">{donor.segment}</span></td>
                <td>{donor.giftCount}</td>
                <td className="font-bold">{money(donor.totalGiven)}</td>
                <td>{donor.lastGiftAt ? dateShort(donor.lastGiftAt) : "None"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      ) : null}
    </section>
  );
}
