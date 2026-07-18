package com.impactifly.repository;

import com.impactifly.domain.Donation;
import java.util.List;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DonationRepository extends JpaRepository<Donation, Long> {

  @EntityGraph(attributePaths = {"donor", "campaign"})
  List<Donation> findTop10ByOrderByDonatedAtDesc();
}
