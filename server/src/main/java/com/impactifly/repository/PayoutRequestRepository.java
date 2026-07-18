package com.impactifly.repository;

import com.impactifly.domain.PayoutRequest;
import com.impactifly.domain.PayoutStatus;
import java.util.List;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PayoutRequestRepository extends JpaRepository<PayoutRequest, Long> {

  @EntityGraph(attributePaths = "campaign")
  List<PayoutRequest> findByStatusOrderByRequestedOnAsc(PayoutStatus status);

  @EntityGraph(attributePaths = "campaign")
  List<PayoutRequest> findAllByOrderByRequestedOnDesc();
}
