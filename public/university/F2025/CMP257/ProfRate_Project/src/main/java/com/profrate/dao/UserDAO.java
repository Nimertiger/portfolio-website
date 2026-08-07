package com.profrate.dao;

import com.profrate.model.User;
import com.profrate.util.DBConnection;
import java.sql.*;
import java.util.*;

public class UserDAO {

    // INSERT
    public boolean register(User u) {
        String sql = "INSERT INTO users (name, email, password, role) VALUES(?,?,?,?)";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setString(1, u.getName());
            stmt.setString(2, u.getEmail());
            stmt.setString(3, u.getPassword());
            stmt.setString(4, u.getRole());

            return stmt.executeUpdate() > 0;
        }
        catch (Exception e) { e.printStackTrace(); return false; }
    }

    // LOGIN
    public User login(String email, String password) {
        String sql = "SELECT * FROM users WHERE email=? AND password=?";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setString(1, email);
            stmt.setString(2, password);

            ResultSet rs = stmt.executeQuery();
            if (rs.next()) {
                return new User(
                    rs.getInt("user_id"),
                    rs.getString("name"),
                    rs.getString("email"),
                    rs.getString("password"),
                    rs.getString("role")
                );
            }
        }
        catch (Exception e) { e.printStackTrace(); }
        return null;
    }

    // GET BY ID
    public User getUserById(int id) {
        String sql = "SELECT * FROM users WHERE user_id=?";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setInt(1, id);
            ResultSet rs = stmt.executeQuery();

            if (rs.next()) {
                return new User(
                    rs.getInt("user_id"),
                    rs.getString("name"),
                    rs.getString("email"),
                    rs.getString("password"),
                    rs.getString("role")
                );
            }
        }
        catch (Exception e) { e.printStackTrace(); }
        return null;
    }
}
