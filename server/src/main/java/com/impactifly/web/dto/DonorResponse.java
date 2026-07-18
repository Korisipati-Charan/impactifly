package com.impactifly.web.dto;

import com.impactifly.domain.Donor;
import java.math.BigDecimal;
import java.time.OffsetDateTime;

public record DonorResponse(
    Long id,
    String name,
    String email,
    BigDecimal totalGiven,
    int giftCount,
    boolean recurring,
    String segment,
    OffsetDateTime lastGiftAt
) {
  public static DonorResponse from(Donor donor) {
    return new DonorResponse(
        donor.getId(),
        donor.getName(),
        donor.getEmail(),
        donor.getTotalGiven(),
        donor.getGiftCount(),
        donor.isRecurring(),
        donor.getSegment(),
        donor.getLastGiftAt()
    );
  }
}
