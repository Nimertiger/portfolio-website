package com.profrate.servlet;

import com.profrate.dao.ProfessorDAO;
import com.profrate.model.Professor;

import jakarta.servlet.*;
import jakarta.servlet.http.*;
import jakarta.servlet.annotation.*;
import java.io.IOException;


public class SearchProfForRatingServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws ServletException, IOException {

        resp.setContentType("application/json");
        resp.setCharacterEncoding("UTF-8");

        String name = req.getParameter("name");

        ProfessorDAO dao = new ProfessorDAO();
        Professor p = dao.getByName(name);

        if (p == null) {
            resp.getWriter().write("{\"found\": false}");
            return;
        }

        // Return JSON
        resp.getWriter().write(
            "{\"found\": true, " +
            "\"id\": " + p.getProfessorId() + ", " +
            "\"name\": \"" + p.getProfessorName() + "\"}"
        );
    }
}
