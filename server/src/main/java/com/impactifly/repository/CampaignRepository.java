package com.impactifly.repository;

import com.impactifly.domain.Campaign;
import com.impactifly.domain.CampaignStatus;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CampaignRepository extends JpaRepository<Campaign, Long> {

  List<Campaign> findByStatusOrderByEndDateAsc(CampaignStatus status);

  Page<Campaign> findByStatus(CampaignStatus status, Pageable pageable);
}
