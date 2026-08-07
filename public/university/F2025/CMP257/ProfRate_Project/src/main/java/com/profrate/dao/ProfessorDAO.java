package com.profrate.dao;

import com.profrate.model.Professor;
import com.profrate.util.DBConnection;

import java.sql.*;
import java.util.*;

public class ProfessorDAO {

    // ADD PROFESSOR
	public boolean addProfessor(Professor p) {
	    String sql = "INSERT INTO professors (professor_name, department) VALUES (?, ?)";

	    try (Connection conn = DBConnection.getConnection();
	         PreparedStatement stmt = conn.prepareStatement(sql)) {

	        stmt.setString(1, p.getProfessorName());
	        stmt.setString(2, p.getDepartment());

	        return stmt.executeUpdate() > 0;

	    } catch (Exception e) {
	        e.printStackTrace();
	        return false;
	    }
	}


    // GET ALL (OPTIONAL, but already used in your professor list page)
    public List<Professor> getAll() {
        List<Professor> list = new ArrayList<>();

        String sql = "SELECT * FROM professors";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {

            while (rs.next()) {
                list.add(new Professor(
                        rs.getInt("professor_id"),
                        rs.getString("professor_name"),
                        rs.getString("department")
                ));
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        return list;
    }

    // SEARCH BY NAME
    public Professor getByName(String name) {
        String sql = "SELECT * FROM professors WHERE professor_name LIKE ? LIMIT 1";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setString(1, "%" + name + "%");
            ResultSet rs = stmt.executeQuery();

            if (rs.next()) {
                return new Professor(
                    rs.getInt("professor_id"),
                    rs.getString("professor_name"),
                    rs.getString("department")
                );
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        return null;
    }
    
 // Search for multiple professors by partial name
    public List<Professor> searchByName(String name) {
        List<Professor> list = new ArrayList<>();
        String sql = "SELECT * FROM professors WHERE professor_name LIKE ?";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setString(1, "%" + name + "%");
            ResultSet rs = stmt.executeQuery();

            while (rs.next()) {
                list.add(new Professor(
                    rs.getInt("professor_id"),
                    rs.getString("professor_name"),
                    rs.getString("department")
                ));
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return list;
    }

    public List<Professor> search(String query) {

        List<Professor> list = new ArrayList<>();

        String sql = "SELECT * FROM professors WHERE professor_name LIKE ? OR department LIKE ?";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setString(1, "%" + query + "%");
            stmt.setString(2, "%" + query + "%");

            ResultSet rs = stmt.executeQuery();

            while (rs.next()) {
                list.add(new Professor(
                        rs.getInt("professor_id"),
                        rs.getString("professor_name"),
                        rs.getString("department")
                ));
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return list;
    }

    public List<Professor> searchList(String query) {
        List<Professor> list = new ArrayList<>();

        String sql = "SELECT * FROM professors WHERE professor_name LIKE ? OR department LIKE ?";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setString(1, "%" + query + "%");
            stmt.setString(2, "%" + query + "%");

            ResultSet rs = stmt.executeQuery();

            while (rs.next()) {
                list.add(new Professor(
                    rs.getInt("professor_id"),
                    rs.getString("professor_name"),
                    rs.getString("department")
                ));
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return list;
    }
    
    public List<Professor> getTopRated() {
        List<Professor> list = new ArrayList<>();

        String sql = """
            SELECT p.professor_id, p.professor_name, p.department,
            AVG(r.rating) AS avg_rating
            FROM professors p
            JOIN reviews r ON p.professor_id = r.professor_id
            GROUP BY p.professor_id
            ORDER BY avg_rating DESC
            LIMIT 5;
        """;

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {

            while (rs.next()) {
                Professor p = new Professor(
                    rs.getInt("professor_id"),
                    rs.getString("professor_name"),
                    rs.getString("department")
                );
                p.setAverageRating(rs.getDouble("avg_rating"));
                list.add(p);
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return list;
    }


    

    
}
