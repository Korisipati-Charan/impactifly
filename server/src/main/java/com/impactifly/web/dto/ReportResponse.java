package com.impactifly.web.dto;

import java.math.BigDecimal;
import java.util.List;

public record ReportResponse(
    BigDecimal totalRaised,
    BigDecimal totalTarget,
    long donorCount,
    long activeCampaignCount,
    BigDecimal pendingPayoutTotal,
    List<MonthlyTotal> monthlyTotals,
    List<CategoryTotal> categoryTotals,
    List<DonationResponse> recentDonations
) {
}
