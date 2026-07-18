package com.impactifly.domain;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "campaigns")
public class Campaign {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false)
  private String title;

  @Column(nullable = false)
  private String category;

  @Column(nullable = false, precision = 12, scale = 2)
  private BigDecimal targetAmount;

  @Column(nullable = false, precision = 12, scale = 2)
  private BigDecimal raisedAmount = BigDecimal.ZERO;

  @Column(nullable = false)
  private String location;

  @Column(nullable = false)
  private LocalDate endDate;

  @Column(nullable = false)
  private String impactLabel;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false)
  private CampaignStatus status = CampaignStatus.ACTIVE;

  @OneToMany(mappedBy = "campaign", cascade = CascadeType.ALL)
  private List<Donation> donations = new ArrayList<>();

  @OneToMany(mappedBy = "campaign", cascade = CascadeType.ALL, orphanRemoval = true)
  private List<PayoutRequest> payoutRequests = new ArrayList<>();

  protected Campaign() {
  }

  public Campaign(String title, String category, BigDecimal targetAmount, String location, LocalDate endDate, String impactLabel) {
    this.title = title;
    this.category = category;
    this.targetAmount = targetAmount;
    this.location = location;
    this.endDate = endDate;
    this.impactLabel = impactLabel;
  }

  public Long getId() {
    return id;
  }

  public String getTitle() {
    return title;
  }

  public String getCategory() {
    return category;
  }

  public BigDecimal getTargetAmount() {
    return targetAmount;
  }

  public BigDecimal getRaisedAmount() {
    return raisedAmount;
  }

  public String getLocation() {
    return location;
  }

  public LocalDate getEndDate() {
    return endDate;
  }

  public String getImpactLabel() {
    return impactLabel;
  }

  public CampaignStatus getStatus() {
    return status;
  }

  public void addDonation(BigDecimal amount) {
    raisedAmount = raisedAmount.add(amount);
  }

  public void setStatus(CampaignStatus status) {
    this.status = status;
  }
}
