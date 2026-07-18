package com.impactifly.service;

import com.impactifly.domain.PayoutStatus;
import com.impactifly.exception.NotFoundException;
import com.impactifly.repository.PayoutRequestRepository;
import com.impactifly.web.dto.PayoutResponse;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PayoutService {

  private final PayoutRequestRepository payoutRequestRepository;

  public PayoutService(PayoutRequestRepository payoutRequestRepository) {
    this.payoutRequestRepository = payoutRequestRepository;
  }

  @Transactional(readOnly = true)
  public List<PayoutResponse> list(Boolean pendingOnly) {
    var payouts = Boolean.TRUE.equals(pendingOnly)
        ? payoutRequestRepository.findByStatusOrderByRequestedOnAsc(PayoutStatus.PENDING)
        : payoutRequestRepository.findAllByOrderByRequestedOnDesc();
    return payouts.stream().map(PayoutResponse::from).toList();
  }

  @Transactional
  public PayoutResponse approve(Long id) {
    var payout = payoutRequestRepository.findById(id)
        .orElseThrow(() -> new NotFoundException("Payout request not found"));
    payout.approve();
    return PayoutResponse.from(payout);
  }
}
