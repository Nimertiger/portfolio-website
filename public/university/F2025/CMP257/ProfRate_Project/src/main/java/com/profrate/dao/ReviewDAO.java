package com.profrate.dao;




import com.profrate.model.Review;

import com.profrate.util.DBConnection;




import java.sql.*;

import java.util.ArrayList;

import java.util.List;




public class ReviewDAO {




// =========================================================

// ADD NEW PROFESSOR REVIEW

// =========================================================

public boolean addProfessorReview(Review r) {




String sql = "INSERT INTO reviews (user_id, professor_id, clarity, difficulty, helpfulness, workload, grading, comment) " +

"VALUES (?,?,?,?,?,?,?,?)";




try (Connection conn = DBConnection.getConnection();

PreparedStatement stmt = conn.prepareStatement(sql)) {




stmt.setInt(1, r.getUserId());

stmt.setInt(2, r.getProfessorId());

stmt.setInt(3, r.getClarity());

stmt.setInt(4, r.getDifficulty());

stmt.setInt(5, r.getHelpfulness());

stmt.setInt(6, r.getWorkload());

stmt.setInt(7, r.getGrading());

stmt.setString(8, r.getComment());




return stmt.executeUpdate() > 0;




} catch (SQLException | ClassNotFoundException e) {

e.printStackTrace();

}




return false;

}







// =========================================================

// GET REVIEWS BY PROFESSOR ID

// =========================================================

public List<Review> getReviewsByProfessor(int professorId) {




List<Review> list = new ArrayList<>();

String sql = "SELECT * FROM reviews WHERE professor_id=? ORDER BY review_date DESC";




try (Connection conn = DBConnection.getConnection();

PreparedStatement stmt = conn.prepareStatement(sql)) {




stmt.setInt(1, professorId);

ResultSet rs = stmt.executeQuery();




while (rs.next()) {

Review r = new Review();




r.setReviewId(rs.getInt("review_id"));

r.setUserId(rs.getInt("user_id"));

r.setProfessorId(rs.getInt("professor_id"));

r.setClarity(rs.getInt("clarity"));

r.setDifficulty(rs.getInt("difficulty"));

r.setHelpfulness(rs.getInt("helpfulness"));

r.setWorkload(rs.getInt("workload"));

r.setGrading(rs.getInt("grading"));

r.setComment(rs.getString("comment"));

r.setReviewDate(rs.getTimestamp("review_date"));




list.add(r);

}




} catch (SQLException | ClassNotFoundException e) {

e.printStackTrace();

}




return list;

}

}
