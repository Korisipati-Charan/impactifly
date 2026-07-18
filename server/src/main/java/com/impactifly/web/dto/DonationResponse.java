package com.impactifly.web.dto;

import com.impactifly.domain.Donation;
import com.impactifly.domain.DonationFrequency;
import java.math.BigDecimal;
import java.time.OffsetDateTime;

public record DonationResponse(
    String receiptCode,
    String donorName,
    String campaignTitle,
    BigDecimal amount,
    DonationFrequency frequency,
    OffsetDateTime donatedAt
) {
  public static DonationResponse from(Donation donation) {
    return new DonationResponse(
        donation.getReceiptCode(),
        donation.getDonor().getName(),
        donation.getCampaign().getTitle(),
        donation.getAmount(),
        donation.getFrequency(),
        donation.getDonatedAt()
    );
  }
}
