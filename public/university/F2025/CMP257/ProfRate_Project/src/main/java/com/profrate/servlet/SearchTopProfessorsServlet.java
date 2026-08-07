package com.profrate.servlet;

import com.profrate.dao.ProfessorDAO;
import com.profrate.model.Professor;

import jakarta.servlet.*;
import jakarta.servlet.http.*;
import java.io.IOException;
import java.util.List;

public class SearchTopProfessorsServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws ServletException, IOException {

        ProfessorDAO dao = new ProfessorDAO();
        List<Professor> list = dao.getTopRated();

        resp.setContentType("application/json");
        resp.setCharacterEncoding("UTF-8");

        StringBuilder json = new StringBuilder();
        json.append("{\"results\":[");

        for (int i = 0; i < list.size(); i++) {
            Professor p = list.get(i);

            json.append("{")
                .append("\"id\":").append(p.getProfessorId()).append(",")
                .append("\"name\":\"").append(p.getProfessorName()).append("\",")
                .append("\"department\":\"").append(p.getDepartment()).append("\",")
                .append("\"rating\":").append(String.format("%.2f", p.getAverageRating()))
                .append("}");

            if (i < list.size() - 1) json.append(",");
        }

        json.append("]}");
        resp.getWriter().write(json.toString());
    }
}
