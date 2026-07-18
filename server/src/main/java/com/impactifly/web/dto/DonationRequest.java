package com.impactifly.web.dto;

import com.impactifly.domain.DonationFrequency;
import com.impactifly.domain.PaymentMethod;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

public record DonationRequest(
    @NotNull Long campaignId,
    @NotBlank String donorName,
    @Email @NotBlank String donorEmail,
    @NotNull @DecimalMin("1.00") BigDecimal amount,
    @NotNull DonationFrequency frequency,
    @NotNull PaymentMethod paymentMethod,
    boolean employerMatch,
    @Size(max = 180) String note
) {
}
