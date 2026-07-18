package com.impactifly.web;

import com.impactifly.service.DonationService;
import com.impactifly.web.dto.DonationReceipt;
import com.impactifly.web.dto.DonationRequest;
import com.impactifly.web.dto.DonationResponse;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/donations")
public class DonationController {

  private final DonationService donationService;

  public DonationController(DonationService donationService) {
    this.donationService = donationService;
  }

  @PostMapping
  DonationReceipt create(@Valid @RequestBody DonationRequest request) {
    return donationService.record(request);
  }

  @GetMapping("/recent")
  @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
  List<DonationResponse> recent() {
    return donationService.recent();
  }
}
