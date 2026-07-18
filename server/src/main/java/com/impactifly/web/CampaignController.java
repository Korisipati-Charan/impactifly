package com.impactifly.web;

import com.impactifly.domain.CampaignStatus;
import com.impactifly.service.CampaignService;
import com.impactifly.web.dto.CampaignRequest;
import com.impactifly.web.dto.CampaignResponse;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/campaigns")
public class CampaignController {

  private final CampaignService campaignService;

  public CampaignController(CampaignService campaignService) {
    this.campaignService = campaignService;
  }

  @GetMapping
  List<CampaignResponse> list(@RequestParam(required = false) CampaignStatus status, @RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "20") int size) {
    return campaignService.list(status, PageRequest.of(page, size, Sort.by("endDate").ascending()));
  }

  @PostMapping
  @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
  CampaignResponse create(@Valid @RequestBody CampaignRequest request) {
    return campaignService.create(request);
  }

  @PatchMapping("/{id}/status")
  @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
  CampaignResponse status(@PathVariable Long id, @RequestParam CampaignStatus status) {
    return campaignService.updateStatus(id, status);
  }
}
