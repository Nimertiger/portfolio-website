package com.profrate.dao;

import com.profrate.model.Report;
import com.profrate.util.DBConnection;

import java.sql.*;
import java.util.*;

public class ReportDAO {

    // ADD REPORT
    public boolean addReport(Report r) {
        String sql = "INSERT INTO reports(review_id, user_id, reason) VALUES(?,?,?)";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setInt(1, r.getReviewId());
            stmt.setInt(2, r.getUserId());
            stmt.setString(3, r.getReason());

            return stmt.executeUpdate() > 0;
        }
        catch (Exception e) { e.printStackTrace(); return false; }
    }
}
