package com.impactifly.web.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record AuthRequest(
    @Email @NotBlank String email,
    @NotBlank String password
) {
  public AuthRequest {
    email = email == null ? null : email.trim().toLowerCase();
  }
}
