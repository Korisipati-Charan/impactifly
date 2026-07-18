package com.impactifly.service;

import com.impactifly.repository.DonorRepository;
import com.impactifly.web.dto.DonorResponse;
import java.util.List;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class DonorService {

  private final DonorRepository donorRepository;

  public DonorService(DonorRepository donorRepository) {
    this.donorRepository = donorRepository;
  }

  @Transactional(readOnly = true)
  public List<DonorResponse> search(String searchTerm, Pageable pageable) {
    var donorSearch = searchTerm == null ? "" : searchTerm.trim();
    var page = donorSearch.isBlank()
        ? donorRepository.findAll(pageable)
        : donorRepository.findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(donorSearch, donorSearch, pageable);
    return page.map(DonorResponse::from).toList();
  }
}
