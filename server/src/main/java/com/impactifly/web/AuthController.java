package com.impactifly.web;

import com.impactifly.service.AuthService;
import com.impactifly.web.dto.AuthRequest;
import com.impactifly.web.dto.AuthResponse;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

  private final AuthService authService;

  public AuthController(AuthService authService) {
    this.authService = authService;
  }

  @PostMapping("/login")
  AuthResponse login(@Valid @RequestBody AuthRequest request) {
    return authService.login(request);
  }
}
