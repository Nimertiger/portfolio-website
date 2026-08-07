package com.profrate.servlet;

import com.profrate.dao.ReviewDAO;
import com.profrate.model.Review;
import com.profrate.model.User;

import jakarta.servlet.*;
import jakarta.servlet.http.*;
import java.io.IOException;

public class AddReviewServlet extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp)
            throws ServletException, IOException {

        System.out.println("=== ADD PROFESSOR REVIEW ===");

        // Restore session
        HttpSession session = req.getSession(false);
        if (session == null || session.getAttribute("user") == null) {
            System.out.println("NO SESSION FOUND — redirecting.");
            resp.sendRedirect("login.html");
            return;
        }

        User user = (User) session.getAttribute("user");

        try {
            // Read form data
            int professorId = Integer.parseInt(req.getParameter("professor_id"));
            int clarity = Integer.parseInt(req.getParameter("teaching"));
            int difficulty = Integer.parseInt(req.getParameter("difficulty"));
            int helpfulness = Integer.parseInt(req.getParameter("resources"));
            int workload = Integer.parseInt(req.getParameter("assignments"));
            int grading = Integer.parseInt(req.getParameter("grading"));
            String comment = req.getParameter("review");

            // Build review object
            Review r = new Review();
            r.setUserId(user.getUserId());
            r.setProfessorId(professorId);
            r.setClarity(clarity);
            r.setDifficulty(difficulty);
            r.setHelpfulness(helpfulness);
            r.setWorkload(workload);
            r.setGrading(grading);
            r.setComment(comment);

            // Save to DB
            ReviewDAO dao = new ReviewDAO();
            boolean ok = dao.addProfessorReview(r);

            if (ok) {
                req.setAttribute("professor_id", professorId);

                // Forward (NOT redirect) → keeps the page and shows message
                RequestDispatcher rd = req.getRequestDispatcher("review_success.jsp");
                rd.forward(req, resp);
            } else {
                resp.sendRedirect("review_success.jsp?error=1");
            }

        } catch (Exception e) {
            e.printStackTrace();
            resp.sendRedirect("review_success.jsp?error=2");
        }
    }
}
