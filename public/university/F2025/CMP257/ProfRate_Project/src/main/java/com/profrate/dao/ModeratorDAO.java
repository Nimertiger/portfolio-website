package com.profrate.dao;

import com.profrate.util.DBConnection;
import java.sql.*;

public class ModeratorDAO {

    public boolean login(String username, String password) {
        String sql = "SELECT * FROM moderator WHERE username=? AND password=?";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setString(1, username);
            stmt.setString(2, password);

            ResultSet rs = stmt.executeQuery();
            return rs.next(); // true if valid moderator

        } catch (Exception e) {
            e.printStackTrace();
        }
        return false;
    }
}
