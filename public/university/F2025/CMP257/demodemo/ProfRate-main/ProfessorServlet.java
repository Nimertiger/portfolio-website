import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class ProfessorServlet extends HttpServlet {
    protected void doPost(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        Connection conn = null;
        PreparedStatement stmt = null;
        
        try {
            conn = DatabaseConnection.getConnection();
            String name = request.getParameter("profName");
            String department = request.getParameter("department");
            String university = request.getParameter("university");
            
            stmt = DatabaseConnection.getAddProfessorStatement(conn, name, department, university);
            int result = stmt.executeUpdate();
            
            response.getWriter().append(result > 0 ? "Professor added successfully!" : "Failed to add professor!");
            
        } catch (Exception e) {
            response.getWriter().append("Error: " + e.getMessage());
        } finally {
            try {
                if (stmt != null) stmt.close();
                DatabaseConnection.closeConnection(conn);
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
    }
}
