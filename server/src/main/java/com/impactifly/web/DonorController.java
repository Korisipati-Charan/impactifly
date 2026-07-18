package com.impactifly.web;

import com.impactifly.service.DonorService;
import com.impactifly.web.dto.DonorResponse;
import java.util.List;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/donors")
public class DonorController {

  private final DonorService donorService;

  public DonorController(DonorService donorService) {
    this.donorService = donorService;
  }

  @GetMapping
  @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
  List<DonorResponse> search(@RequestParam(defaultValue = "") String q, @RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "25") int size) {
    return donorService.search(q, PageRequest.of(page, size, Sort.by("totalGiven").descending()));
  }
}
