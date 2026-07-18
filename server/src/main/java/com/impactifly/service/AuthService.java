package com.impactifly.service;

import com.impactifly.repository.UserAccountRepository;
import com.impactifly.security.JwtService;
import com.impactifly.web.dto.AuthRequest;
import com.impactifly.web.dto.AuthResponse;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

  private final UserAccountRepository userAccountRepository;
  private final PasswordEncoder passwordEncoder;
  private final JwtService jwtService;

  public AuthService(UserAccountRepository userAccountRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
    this.userAccountRepository = userAccountRepository;
    this.passwordEncoder = passwordEncoder;
    this.jwtService = jwtService;
  }

  public AuthResponse login(AuthRequest loginRequest) {
    var normalizedEmail = loginRequest.email().trim().toLowerCase();
    var userAccount = userAccountRepository.findByEmail(normalizedEmail)
        .orElseThrow(() -> new BadCredentialsException("Invalid email or password"));
    if (!passwordEncoder.matches(loginRequest.password(), userAccount.getPasswordHash())) {
      throw new BadCredentialsException("Invalid email or password");
    }
    return new AuthResponse(
        jwtService.createToken(userAccount),
        userAccount.getName(),
        userAccount.getEmail(),
        userAccount.getRole()
    );
  }
}
