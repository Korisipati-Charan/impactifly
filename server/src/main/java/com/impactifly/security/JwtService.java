package com.impactifly.security;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.impactifly.domain.UserAccount;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Base64;
import java.util.Map;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class JwtService {

  private static final String HMAC_ALGORITHM = "HmacSHA256";
  private static final Base64.Encoder BASE64_URL_ENCODER = Base64.getUrlEncoder().withoutPadding();
  private static final Base64.Decoder BASE64_URL_DECODER = Base64.getUrlDecoder();

  private final ObjectMapper objectMapper;
  private final String issuer;
  private final String signingSecret;
  private final long expiresInMinutes;

  public JwtService(ObjectMapper objectMapper, @Value("${app.jwt.issuer}") String issuer, @Value("${app.jwt.secret}") String secret, @Value("${app.jwt.expires-in-minutes}") long expiresInMinutes) {
    this.objectMapper = objectMapper;
    this.issuer = issuer;
    this.signingSecret = secret;
    this.expiresInMinutes = expiresInMinutes;
  }

  public String createToken(UserAccount userAccount) {
    try {
      var now = Instant.now();
      var header = Map.of("alg", "HS256", "typ", "JWT");
      var claims = Map.of(
          "iss", issuer,
          "sub", userAccount.getEmail(),
          "name", userAccount.getName(),
          "role", userAccount.getRole().name(),
          "iat", now.getEpochSecond(),
          "exp", now.plusSeconds(expiresInMinutes * 60).getEpochSecond()
      );
      var unsignedToken = encodeJson(header) + "." + encodeJson(claims);
      return unsignedToken + "." + sign(unsignedToken);
    } catch (Exception exception) {
      throw new IllegalStateException("Unable to create authentication token", exception);
    }
  }

  public String subject(String token) {
    try {
      var parts = token.split("\\.");
      requireThreeTokenParts(parts);
      var unsignedToken = parts[0] + "." + parts[1];
      if (!sign(unsignedToken).equals(parts[2])) {
        throw new IllegalArgumentException("Invalid token signature");
      }
      var claims = readClaims(parts[1]);
      if (!issuer.equals(claims.get("iss"))) {
        throw new IllegalArgumentException("Invalid token issuer");
      }
      var expiresAt = Number.class.cast(claims.get("exp")).longValue();
      if (Instant.now().getEpochSecond() > expiresAt) {
        throw new IllegalArgumentException("Token expired");
      }
      return String.valueOf(claims.get("sub"));
    } catch (Exception exception) {
      throw new IllegalArgumentException("Invalid token", exception);
    }
  }

  private String encodeJson(Object value) throws Exception {
    return BASE64_URL_ENCODER.encodeToString(objectMapper.writeValueAsBytes(value));
  }

  private Map<String, Object> readClaims(String encodedClaims) throws Exception {
    return objectMapper.readValue(BASE64_URL_DECODER.decode(encodedClaims), new TypeReference<>() {
    });
  }

  private void requireThreeTokenParts(String[] parts) {
    if (parts.length != 3) {
      throw new IllegalArgumentException("Malformed token");
    }
  }

  private String sign(String unsignedToken) throws Exception {
    var mac = Mac.getInstance(HMAC_ALGORITHM);
    var key = new SecretKeySpec(signingSecret.getBytes(StandardCharsets.UTF_8), HMAC_ALGORITHM);
    mac.init(key);
    return BASE64_URL_ENCODER.encodeToString(mac.doFinal(unsignedToken.getBytes(StandardCharsets.UTF_8)));
  }
}
