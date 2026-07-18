package com.impactifly.repository;

import com.impactifly.web.dto.CategoryTotal;
import com.impactifly.web.dto.MonthlyTotal;
import java.util.List;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class DonationReportJdbcRepository {

  private final JdbcTemplate jdbcTemplate;

  public DonationReportJdbcRepository(JdbcTemplate jdbcTemplate) {
    this.jdbcTemplate = jdbcTemplate;
  }

  public List<MonthlyTotal> monthlyTotals() {
    var sql = """
      select formatdatetime(donated_at, 'yyyy-MM') as month_key,
             sum(amount) as total
        from donations
       group by formatdatetime(donated_at, 'yyyy-MM')
       order by month_key
      """;
    return jdbcTemplate.query(sql, (rs, rowNum) -> new MonthlyTotal(rs.getString("month_key"), rs.getBigDecimal("total")));
  }

  public List<CategoryTotal> categoryTotals() {
    var sql = """
      select c.category as category,
             sum(d.amount) as total
        from donations d
        join campaigns c on c.id = d.campaign_id
       group by c.category
       order by total desc
      """;
    return jdbcTemplate.query(sql, (rs, rowNum) -> new CategoryTotal(rs.getString("category"), rs.getBigDecimal("total")));
  }
}
