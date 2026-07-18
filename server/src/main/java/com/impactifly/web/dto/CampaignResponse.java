package com.impactifly.web.dto;

import com.impactifly.domain.Campaign;
import com.impactifly.domain.CampaignStatus;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;

public record CampaignResponse(
    Long id,
    String title,
    String category,
    BigDecimal targetAmount,
    BigDecimal raisedAmount,
    int fundedPercent,
    String location,
    LocalDate endDate,
    String impactLabel,
    CampaignStatus status
) {
  public static CampaignResponse from(Campaign campaign) {
    var funded = campaign.getTargetAmount().signum() == 0
        ? 0
        : campaign.getRaisedAmount()
            .multiply(BigDecimal.valueOf(100))
            .divide(campaign.getTargetAmount(), 0, RoundingMode.HALF_UP)
            .min(BigDecimal.valueOf(100))
            .intValue();
    return new CampaignResponse(
        campaign.getId(),
        campaign.getTitle(),
        campaign.getCategory(),
        campaign.getTargetAmount(),
        campaign.getRaisedAmount(),
        funded,
        campaign.getLocation(),
        campaign.getEndDate(),
        campaign.getImpactLabel(),
        campaign.getStatus()
    );
  }
}
