package com.impactifly.web.dto;

import com.impactifly.domain.Role;

public record AuthResponse(
    String token,
    String name,
    String email,
    Role role
) {
}
