import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.SQLException;

public class ProfessorOperations {
    public static void main(String[] args) {
        try {
            Connection conn = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/profrate", "root", "password123");
            
            String sql = "INSERT INTO professors (prof_name, department, university) VALUES (?, ?, ?)";
            PreparedStatement stmt = conn.prepareStatement(sql);
            stmt.setString(1, "Dr. Smith");
            stmt.setString(2, "Computer Science");
            stmt.setString(3, "University");
            
            stmt.executeUpdate();
            System.out.println("Professor added!");
            
            stmt.close();
            conn.close();
        } catch (SQLException e) {
            System.err.println("Error: " + e.getMessage());
        }
    }
}
