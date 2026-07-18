export const queryKeys = {
  campaigns: ["campaigns"],
  summary: ["summary"],
  payouts: ["payouts"],
  donors: (searchTerm) => ["donors", searchTerm]
};
