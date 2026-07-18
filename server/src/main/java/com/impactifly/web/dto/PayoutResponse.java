package com.impactifly.web.dto;

import com.impactifly.domain.PayoutRequest;
import com.impactifly.domain.PayoutStatus;
import java.math.BigDecimal;
import java.time.LocalDate;

public record PayoutResponse(
    Long id,
    Long campaignId,
    String campaignTitle,
    String vendor,
    BigDecimal amount,
    PayoutStatus status,
    LocalDate requestedOn
) {
  public static PayoutResponse from(PayoutRequest payout) {
    return new PayoutResponse(
        payout.getId(),
        payout.getCampaign().getId(),
        payout.getCampaign().getTitle(),
        payout.getVendor(),
        payout.getAmount(),
        payout.getStatus(),
        payout.getRequestedOn()
    );
  }
}
