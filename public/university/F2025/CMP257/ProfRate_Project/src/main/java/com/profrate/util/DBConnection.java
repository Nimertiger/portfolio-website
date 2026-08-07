package com.profrate.util;

import java.sql.*;

public class DBConnection {

    private static final String URL =
        "jdbc:mysql://localhost:3306/ProfRate_DB?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC";

    private static final String USER = "root";
    private static final String PASSWORD = "b00102221@aus.edu";

    public static Connection getConnection()
            throws SQLException, ClassNotFoundException {

        Class.forName("com.mysql.cj.jdbc.Driver");
        Connection conn = DriverManager.getConnection(URL, USER, PASSWORD);

        System.out.println("\n===== DATABASE CONNECTED =====");

        Statement stmt = conn.createStatement();

        // -------------------------------------
        // USERS
        // -------------------------------------
        System.out.println("\n--- USERS TABLE ---");
        ResultSet rs1 = stmt.executeQuery("SELECT * FROM users");
        while (rs1.next()) {
            System.out.println(
                rs1.getInt("user_id") + " | " +
                rs1.getString("name") + " | " +
                rs1.getString("email") + " | " +
                rs1.getString("role")
            );
        }

        // -------------------------------------
        // PROFESSORS
        // -------------------------------------
        System.out.println("\n--- PROFESSORS TABLE ---");
        ResultSet rs2 = stmt.executeQuery("SELECT * FROM professors");
        while (rs2.next()) {
            System.out.println(
                rs2.getInt("professor_id") + " | " +
                rs2.getString("professor_name") + " | " +
                rs2.getString("department")
            );
        }

        // -------------------------------------
        // COURSES
        // -------------------------------------
        System.out.println("\n--- COURSES TABLE ---");
        ResultSet rs3 = stmt.executeQuery("SELECT * FROM courses");
        while (rs3.next()) {
            System.out.println(
                rs3.getInt("course_id") + " | " +
                rs3.getString("course_code") + " | " +
                rs3.getString("course_name") + " | " +
                rs3.getInt("professor_id")
            );
        }

        // -------------------------------------
        // REVIEWS
        // -------------------------------------
        System.out.println("\n--- REVIEWS TABLE ---");
        ResultSet rs4 = stmt.executeQuery("SELECT * FROM reviews");
        while (rs4.next()) {
            System.out.println(
                rs4.getInt("review_id") + " | " +
                rs4.getInt("user_id") + " | " +
                rs4.getInt("course_id") + " | " +
                rs4.getInt("rating") + " | " +
                rs4.getString("comment") + " | " +
                rs4.getTimestamp("review_date")
            );
        }

        // -------------------------------------
        // REPORTS
        // -------------------------------------
        System.out.println("\n--- REPORTS TABLE ---");
        ResultSet rs5 = stmt.executeQuery("SELECT * FROM reports");
        while (rs5.next()) {
            System.out.println(
                rs5.getInt("report_id") + " | " +
                rs5.getInt("review_id") + " | " +
                rs5.getInt("user_id") + " | " +
                rs5.getString("reason") + " | " +
                rs5.getTimestamp("report_date")
            );
        }

        // -------------------------------------
        // REVIEW NOTES
        // -------------------------------------
        System.out.println("\n--- REVIEW NOTES TABLE ---");
        ResultSet rs6 = stmt.executeQuery("SELECT * FROM review_notes");
        while (rs6.next()) {
            System.out.println(
                rs6.getInt("note_id") + " | " +
                rs6.getInt("review_id") + " | " +
                rs6.getInt("moderator_id") + " | " +
                rs6.getString("note") + " | " +
                rs6.getTimestamp("created_at")
            );
        }

        // -------------------------------------
        // MODERATOR TABLE
        // -------------------------------------
        System.out.println("\n--- MODERATOR TABLE ---");
        ResultSet rs7 = stmt.executeQuery("SELECT * FROM moderator");
        while (rs7.next()) {
            System.out.println(
                rs7.getInt("moderator_id") + " | " +
                rs7.getInt("user_id")
            );
        }

        System.out.println("\n===== DATABASE POPULATION COMPLETE =====\n");

        return conn;
    }
}
