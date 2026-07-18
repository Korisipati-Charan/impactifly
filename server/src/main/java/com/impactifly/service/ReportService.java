package com.impactifly.service;

import com.impactifly.domain.CampaignStatus;
import com.impactifly.domain.PayoutStatus;
import com.impactifly.repository.CampaignRepository;
import com.impactifly.repository.DonationReportJdbcRepository;
import com.impactifly.repository.DonationRepository;
import com.impactifly.repository.DonorRepository;
import com.impactifly.repository.PayoutRequestRepository;
import com.impactifly.web.dto.DonationResponse;
import com.impactifly.web.dto.ReportResponse;
import java.math.BigDecimal;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ReportService {

  private final CampaignRepository campaignRepository;
  private final DonorRepository donorRepository;
  private final DonationRepository donationRepository;
  private final PayoutRequestRepository payoutRequestRepository;
  private final DonationReportJdbcRepository reportJdbcRepository;

  public ReportService(CampaignRepository campaignRepository, DonorRepository donorRepository, DonationRepository donationRepository, PayoutRequestRepository payoutRequestRepository, DonationReportJdbcRepository reportJdbcRepository) {
    this.campaignRepository = campaignRepository;
    this.donorRepository = donorRepository;
    this.donationRepository = donationRepository;
    this.payoutRequestRepository = payoutRequestRepository;
    this.reportJdbcRepository = reportJdbcRepository;
  }

  @Transactional(readOnly = true)
  public ReportResponse summary() {
    var campaigns = campaignRepository.findAll();
    var totalRaised = campaigns.stream().map(campaign -> campaign.getRaisedAmount()).reduce(BigDecimal.ZERO, BigDecimal::add);
    var totalTarget = campaigns.stream().map(campaign -> campaign.getTargetAmount()).reduce(BigDecimal.ZERO, BigDecimal::add);
    var pendingPayoutTotal = payoutRequestRepository.findByStatusOrderByRequestedOnAsc(PayoutStatus.PENDING).stream()
        .map(payout -> payout.getAmount())
        .reduce(BigDecimal.ZERO, BigDecimal::add);
    var activeCampaignCount = campaigns.stream().filter(campaign -> campaign.getStatus() == CampaignStatus.ACTIVE).count();
    var recentDonations = donationRepository.findTop10ByOrderByDonatedAtDesc().stream().map(DonationResponse::from).toList();

    return new ReportResponse(
        totalRaised,
        totalTarget,
        donorRepository.count(),
        activeCampaignCount,
        pendingPayoutTotal,
        reportJdbcRepository.monthlyTotals(),
        reportJdbcRepository.categoryTotals(),
        recentDonations
    );
  }
}
