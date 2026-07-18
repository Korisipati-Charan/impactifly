package com.impactifly.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import java.time.OffsetDateTime;

@Entity
@Table(name = "donations")
public class Donation {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false, unique = true)
  private String receiptCode;

  @ManyToOne(fetch = FetchType.LAZY, optional = false)
  @JoinColumn(name = "donor_id")
  private Donor donor;

  @ManyToOne(fetch = FetchType.LAZY, optional = false)
  @JoinColumn(name = "campaign_id")
  private Campaign campaign;

  @Column(nullable = false, precision = 12, scale = 2)
  private BigDecimal amount;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false)
  private DonationFrequency frequency;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false)
  private PaymentMethod paymentMethod;

  @Column(length = 220)
  private String note;

  @Column(nullable = false)
  private OffsetDateTime donatedAt;

  protected Donation() {
  }

  public Donation(String receiptCode, Donor donor, Campaign campaign, BigDecimal amount, DonationFrequency frequency, PaymentMethod paymentMethod, String note, OffsetDateTime donatedAt) {
    this.receiptCode = receiptCode;
    this.donor = donor;
    this.campaign = campaign;
    this.amount = amount;
    this.frequency = frequency;
    this.paymentMethod = paymentMethod;
    this.note = note;
    this.donatedAt = donatedAt;
  }

  public Long getId() {
    return id;
  }

  public String getReceiptCode() {
    return receiptCode;
  }

  public Donor getDonor() {
    return donor;
  }

  public Campaign getCampaign() {
    return campaign;
  }

  public BigDecimal getAmount() {
    return amount;
  }

  public DonationFrequency getFrequency() {
    return frequency;
  }

  public PaymentMethod getPaymentMethod() {
    return paymentMethod;
  }

  public String getNote() {
    return note;
  }

  public OffsetDateTime getDonatedAt() {
    return donatedAt;
  }
}
