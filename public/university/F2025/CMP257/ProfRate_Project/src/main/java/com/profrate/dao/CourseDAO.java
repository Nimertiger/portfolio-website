package com.profrate.dao;

import com.profrate.model.Course;
import com.profrate.util.DBConnection;

import java.sql.*;
import java.util.*;

public class CourseDAO {

    public List<Course> getCoursesByProfessor(int professorId) {
        List<Course> list = new ArrayList<>();

        String sql = "SELECT * FROM courses WHERE professor_id=?";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setInt(1, professorId);
            ResultSet rs = stmt.executeQuery();

            while (rs.next()) {
                list.add(new Course(
                    rs.getInt("course_id"),
                    rs.getString("course_code"),
                    rs.getString("course_name"),
                    rs.getInt("professor_id")
                ));
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return list;
    }
}
