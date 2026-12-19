import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import javax.sql.DataSource;

// Direct bridge to sandbox/backend/src/server.ts (pg.Pool + $1, $2 + BEGIN/COMMIT/ROLLBACK)
public class EnrollmentRepoBridge {
  private final DataSource dataSource; // Equivalent to pg.Pool (HikariCP)

  public EnrollmentRepoBridge(DataSource dataSource) {
    this.dataSource = dataSource;
  }

  public long enrollAtomically(long studentId, long courseId) throws SQLException {
    try (Connection conn = dataSource.getConnection()) {
      conn.setAutoCommit(false); // Equivalent to BEGIN
      try (PreparedStatement ps = conn.prepareStatement(
          "INSERT INTO enrollments (student_id, course_id, progress_pct, status) "
              + "VALUES (?, ?, 0, 'active') RETURNING id")) {
        ps.setLong(1, studentId); // Equivalent to $1 parameterized binding
        ps.setLong(2, courseId);  // Equivalent to $2
        try (ResultSet rs = ps.executeQuery()) {
          rs.next();
          long id = rs.getLong("id");
          conn.commit(); // Equivalent to COMMIT
          return id;
        }
      } catch (SQLException e) {
        conn.rollback(); // Equivalent to ROLLBACK
        throw e;
      }
    } // try-with-resources auto-closes === finally { client.release(); }
  }
}
