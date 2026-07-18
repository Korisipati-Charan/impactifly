package com.impactifly.domain;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "donors")
public class Donor {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false)
  private String name;

  @Column(nullable = false, unique = true)
  private String email;

  @Column(nullable = false, precision = 12, scale = 2)
  private BigDecimal totalGiven = BigDecimal.ZERO;

  @Column(nullable = false)
  private int giftCount;

  @Column(nullable = false)
  private boolean recurring;

  @Column(nullable = false)
  private String segment = "New";

  private OffsetDateTime lastGiftAt;

  @OneToMany(mappedBy = "donor", cascade = CascadeType.ALL)
  private List<Donation> donations = new ArrayList<>();

  protected Donor() {
  }

  public Donor(String name, String email) {
    this.name = name;
    this.email = email;
  }

  public Long getId() {
    return id;
  }

  public String getName() {
    return name;
  }

  public String getEmail() {
    return email;
  }

  public BigDecimal getTotalGiven() {
    return totalGiven;
  }

  public int getGiftCount() {
    return giftCount;
  }

  public boolean isRecurring() {
    return recurring;
  }

  public String getSegment() {
    return segment;
  }

  public OffsetDateTime getLastGiftAt() {
    return lastGiftAt;
  }

  public void recordGift(BigDecimal amount, boolean recurringGift, OffsetDateTime giftDate) {
    totalGiven = totalGiven.add(amount);
    giftCount += 1;
    recurring = recurring || recurringGift;
    lastGiftAt = giftDate;
    segment = determineSegment();
  }

  public void updateContact(String name) {
    this.name = name;
  }

  private String determineSegment() {
    if (recurring) {
      return "Sustainer";
    }
    if (totalGiven.compareTo(BigDecimal.valueOf(1000)) >= 0) {
      return "Major";
    }
    return giftCount > 1 ? "Repeat" : "New";
  }
}
