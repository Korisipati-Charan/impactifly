package com.impactifly.web;

import com.impactifly.service.PayoutService;
import com.impactifly.web.dto.PayoutResponse;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/payouts")
@PreAuthorize("hasRole('ADMIN')")
public class PayoutController {

  private final PayoutService payoutService;

  public PayoutController(PayoutService payoutService) {
    this.payoutService = payoutService;
  }

  @GetMapping
  List<PayoutResponse> list(@RequestParam(defaultValue = "false") Boolean pendingOnly) {
    return payoutService.list(pendingOnly);
  }

  @PatchMapping("/{id}/approve")
  PayoutResponse approve(@PathVariable Long id) {
    return payoutService.approve(id);
  }
}
