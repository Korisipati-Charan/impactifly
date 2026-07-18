package com.impactifly.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Info;
import org.springframework.context.annotation.Configuration;

@Configuration
@OpenAPIDefinition(info = @Info(
    title = "Impactifly Donation Management API",
    version = "1.0.0",
    description = "REST API for campaigns, donations, donors, reports, JWT authentication, and payout approvals."
))
public class OpenApiConfig {
}
