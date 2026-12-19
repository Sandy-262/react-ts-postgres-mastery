import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

// Direct bridge to Module 9 (SQL GROUP BY + FILTER <-> Java Streams)
public class StreamsVsSql {
  public record Order(String track, String status, BigDecimal amount) {}

  public static Map<String, BigDecimal> paidRevenueByTrack(List<Order> orders) {
    return orders.stream()
        .filter(o -> "paid".equals(o.status()))          // SQL: WHERE / FILTER (WHERE ...)
        .collect(Collectors.groupingBy(                   // SQL: GROUP BY c.track
            Order::track,
            Collectors.reducing(BigDecimal.ZERO,
                Order::amount, BigDecimal::add)));        // SQL: SUM(o.amount)
  }
}
