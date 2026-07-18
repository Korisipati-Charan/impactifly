package com.impactifly.web.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.time.LocalDate;

public record CampaignRequest(
    @NotBlank String title,
    @NotBlank String category,
    @NotNull @DecimalMin("500.00") BigDecimal targetAmount,
    @NotBlank String location,
    @NotNull LocalDate endDate,
    @NotBlank String impactLabel
) {
}
