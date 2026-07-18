package com.impactifly.config;

import com.impactifly.domain.Campaign;
import com.impactifly.domain.Donation;
import com.impactifly.domain.DonationFrequency;
import com.impactifly.domain.Donor;
import com.impactifly.domain.PaymentMethod;
import com.impactifly.domain.PayoutRequest;
import com.impactifly.domain.Role;
import com.impactifly.domain.UserAccount;
import com.impactifly.repository.CampaignRepository;
import com.impactifly.repository.DonationRepository;
import com.impactifly.repository.DonorRepository;
import com.impactifly.repository.PayoutRequestRepository;
import com.impactifly.repository.UserAccountRepository;
import jakarta.transaction.Transactional;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements ApplicationRunner {

  private final UserAccountRepository userAccountRepository;
  private final CampaignRepository campaignRepository;
  private final DonorRepository donorRepository;
  private final DonationRepository donationRepository;
  private final PayoutRequestRepository payoutRequestRepository;
  private final PasswordEncoder passwordEncoder;

  public DataSeeder(UserAccountRepository userAccountRepository, CampaignRepository campaignRepository, DonorRepository donorRepository, DonationRepository donationRepository, PayoutRequestRepository payoutRequestRepository, PasswordEncoder passwordEncoder) {
    this.userAccountRepository = userAccountRepository;
    this.campaignRepository = campaignRepository;
    this.donorRepository = donorRepository;
    this.donationRepository = donationRepository;
    this.payoutRequestRepository = payoutRequestRepository;
    this.passwordEncoder = passwordEncoder;
  }

  @Override
  @Transactional
  public void run(ApplicationArguments args) {
    if (userAccountRepository.count() > 0) {
      return;
    }

    userAccountRepository.save(new UserAccount("Admin User", "admin@impactifly.test", passwordEncoder.encode("admin123"), Role.ADMIN));
    userAccountRepository.save(new UserAccount("Program Manager", "manager@impactifly.test", passwordEncoder.encode("manager123"), Role.MANAGER));

    var water = campaignRepository.save(new Campaign("Clean Water Wells", "Health", amountOf("45000"), "Rural Arizona", LocalDate.of(2026, 9, 30), "12 wells funded"));
    var meals = campaignRepository.save(new Campaign("Weekend Meals Fund", "Food", amountOf("28000"), "Chicago, IL", LocalDate.of(2026, 8, 18), "8,920 meals packed"));
    var learning = campaignRepository.save(new Campaign("After School Learning", "Education", amountOf("36000"), "Atlanta, GA", LocalDate.of(2026, 11, 5), "340 students enrolled"));
    var clinic = campaignRepository.save(new Campaign("Mobile Health Clinic", "Medical", amountOf("52000"), "Central Valley, CA", LocalDate.of(2026, 10, 14), "1,540 visits covered"));

    var ada = donorRepository.save(new Donor("Ada Martin", "ada.martin@example.com"));
    var mira = donorRepository.save(new Donor("Mira Patel", "mira.patel@example.com"));
    var jon = donorRepository.save(new Donor("Jon Bell", "jon.bell@example.com"));

    seedDonation("DON-9001", ada, water, "500", DonationFrequency.MONTHLY, PaymentMethod.CARD, OffsetDateTime.parse("2026-07-12T10:24:00+05:30"));
    seedDonation("DON-9002", mira, meals, "250", DonationFrequency.MONTHLY, PaymentMethod.BANK, OffsetDateTime.parse("2026-07-13T13:40:00+05:30"));
    seedDonation("DON-9003", jon, learning, "160", DonationFrequency.ONE_TIME, PaymentMethod.CARD, OffsetDateTime.parse("2026-07-08T16:10:00+05:30"));
    seedDonation("DON-9004", ada, meals, "350", DonationFrequency.MONTHLY, PaymentMethod.CARD, OffsetDateTime.parse("2026-06-16T11:05:00+05:30"));
    seedDonation("DON-9005", mira, water, "300", DonationFrequency.MONTHLY, PaymentMethod.BANK, OffsetDateTime.parse("2026-05-21T12:45:00+05:30"));
    seedDonation("DON-9006", jon, clinic, "240", DonationFrequency.ONE_TIME, PaymentMethod.CARD, OffsetDateTime.parse("2026-04-18T15:30:00+05:30"));

    payoutRequestRepository.save(new PayoutRequest(meals, "City Food Bank", amountOf("6800"), LocalDate.of(2026, 7, 14)));
    payoutRequestRepository.save(new PayoutRequest(water, "AquaBuild Cooperative", amountOf("12500"), LocalDate.of(2026, 7, 13)));
    payoutRequestRepository.save(new PayoutRequest(learning, "Tutor Network", amountOf("4200"), LocalDate.of(2026, 7, 9)));
  }

  private void seedDonation(String receiptCode, Donor donor, Campaign campaign, String amount, DonationFrequency frequency, PaymentMethod paymentMethod, OffsetDateTime donatedAt) {
    var giftAmount = amountOf(amount);
    donor.recordGift(giftAmount, frequency != DonationFrequency.ONE_TIME, donatedAt);
    campaign.addDonation(giftAmount);
    donationRepository.save(new Donation(receiptCode, donor, campaign, giftAmount, frequency, paymentMethod, "", donatedAt));
  }

  private BigDecimal amountOf(String amount) {
    return new BigDecimal(amount);
  }
}
