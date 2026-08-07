package com.profrate.servlet;

import com.profrate.dao.ProfessorDAO;
import com.profrate.model.Professor;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import java.io.IOException;
import java.util.List;

public class ProfessorServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws ServletException, IOException {

        ProfessorDAO dao = new ProfessorDAO();
        List<Professor> list = dao.getAll();

        req.setAttribute("professors", list);
        req.getRequestDispatcher("professors.jsp").forward(req, resp);
    }

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp)
            throws ServletException, IOException {

        String name = req.getParameter("professorName");
        String dep = req.getParameter("department");

        Professor p = new Professor(0, name, dep);

        ProfessorDAO dao = new ProfessorDAO();
        
        if (dao.addProfessor(p)) {
            resp.sendRedirect("add_prof.html?success=1");
        } else {
            resp.sendRedirect("add_prof.html?error=1");
        }

    }
}
