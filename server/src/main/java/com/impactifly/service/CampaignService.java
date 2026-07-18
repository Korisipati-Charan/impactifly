package com.impactifly.service;

import com.impactifly.domain.Campaign;
import com.impactifly.domain.CampaignStatus;
import com.impactifly.exception.NotFoundException;
import com.impactifly.repository.CampaignRepository;
import com.impactifly.web.dto.CampaignRequest;
import com.impactifly.web.dto.CampaignResponse;
import java.util.List;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CampaignService {

  private final CampaignRepository campaignRepository;

  public CampaignService(CampaignRepository campaignRepository) {
    this.campaignRepository = campaignRepository;
  }

  @Transactional(readOnly = true)
  public List<CampaignResponse> list(CampaignStatus status, Pageable pageable) {
    var page = status == null ? campaignRepository.findAll(pageable) : campaignRepository.findByStatus(status, pageable);
    return page.map(CampaignResponse::from).toList();
  }

  @Transactional
  public CampaignResponse create(CampaignRequest request) {
    var campaign = new Campaign(
        request.title(),
        request.category(),
        request.targetAmount(),
        request.location(),
        request.endDate(),
        request.impactLabel()
    );
    return CampaignResponse.from(campaignRepository.save(campaign));
  }

  @Transactional
  public CampaignResponse updateStatus(Long id, CampaignStatus status) {
    var campaign = campaignRepository.findById(id)
        .orElseThrow(() -> new NotFoundException("Campaign not found"));
    campaign.setStatus(status);
    return CampaignResponse.from(campaign);
  }
}
