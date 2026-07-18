package com.impactifly.service;

import com.impactifly.domain.CampaignStatus;
import com.impactifly.domain.Donation;
import com.impactifly.domain.DonationFrequency;
import com.impactifly.domain.Donor;
import com.impactifly.exception.BadRequestException;
import com.impactifly.exception.NotFoundException;
import com.impactifly.repository.CampaignRepository;
import com.impactifly.repository.DonationRepository;
import com.impactifly.repository.DonorRepository;
import com.impactifly.web.dto.DonationReceipt;
import com.impactifly.web.dto.DonationRequest;
import com.impactifly.web.dto.DonationResponse;
import java.time.OffsetDateTime;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class DonationService {

  private final DonationRepository donationRepository;
  private final DonorRepository donorRepository;
  private final CampaignRepository campaignRepository;

  public DonationService(DonationRepository donationRepository, DonorRepository donorRepository, CampaignRepository campaignRepository) {
    this.donationRepository = donationRepository;
    this.donorRepository = donorRepository;
    this.campaignRepository = campaignRepository;
  }

  @Transactional
  public DonationReceipt record(DonationRequest request) {
    var campaign = campaignRepository.findById(request.campaignId())
        .orElseThrow(() -> new NotFoundException("Campaign not found"));
    if (campaign.getStatus() != CampaignStatus.ACTIVE) {
      throw new BadRequestException("Donations are only accepted for active campaigns");
    }

    var donor = donorRepository.findByEmailIgnoreCase(request.donorEmail())
        .map(existing -> {
          existing.updateContact(request.donorName());
          return existing;
        })
        .orElseGet(() -> new Donor(request.donorName(), request.donorEmail().toLowerCase()));

    var donatedAt = OffsetDateTime.now();
    var recurringGift = request.frequency() != DonationFrequency.ONE_TIME;
    donor.recordGift(request.amount(), recurringGift, donatedAt);
    campaign.addDonation(request.amount());

    var donation = new Donation(
        "DON-" + Long.toString(System.currentTimeMillis(), 36).toUpperCase(),
        donor,
        campaign,
        request.amount(),
        request.frequency(),
        request.paymentMethod(),
        buildReceiptNote(request.note(), request.employerMatch()),
        donatedAt
    );

    donorRepository.save(donor);
    campaignRepository.save(campaign);
    return DonationReceipt.from(donationRepository.save(donation));
  }

  @Transactional(readOnly = true)
  public List<DonationResponse> recent() {
    return donationRepository.findTop10ByOrderByDonatedAtDesc().stream()
        .map(DonationResponse::from)
        .toList();
  }

  private String buildReceiptNote(String note, boolean employerMatch) {
    var cleanNote = note == null ? "" : note.trim();
    if (!employerMatch) {
      return cleanNote;
    }
    if (cleanNote.isBlank()) {
      return "Employer match requested";
    }
    return cleanNote + " | Employer match requested";
  }
}
