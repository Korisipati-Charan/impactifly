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
import java.time.LocalDate;

@Entity
@Table(name = "payout_requests")
public class PayoutRequest {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne(fetch = FetchType.LAZY, optional = false)
  @JoinColumn(name = "campaign_id")
  private Campaign campaign;

  @Column(nullable = false)
  private String vendor;

  @Column(nullable = false, precision = 12, scale = 2)
  private BigDecimal amount;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false)
  private PayoutStatus status = PayoutStatus.PENDING;

  @Column(nullable = false)
  private LocalDate requestedOn;

  protected PayoutRequest() {
  }

  public PayoutRequest(Campaign campaign, String vendor, BigDecimal amount, LocalDate requestedOn) {
    this.campaign = campaign;
    this.vendor = vendor;
    this.amount = amount;
    this.requestedOn = requestedOn;
  }

  public Long getId() {
    return id;
  }

  public Campaign getCampaign() {
    return campaign;
  }

  public String getVendor() {
    return vendor;
  }

  public BigDecimal getAmount() {
    return amount;
  }

  public PayoutStatus getStatus() {
    return status;
  }

  public LocalDate getRequestedOn() {
    return requestedOn;
  }

  public void approve() {
    status = PayoutStatus.APPROVED;
  }
}
