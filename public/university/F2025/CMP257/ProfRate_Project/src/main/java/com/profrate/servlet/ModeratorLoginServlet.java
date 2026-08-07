package com.profrate.servlet;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.*;
import java.io.IOException;

public class ModeratorLoginServlet extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        String username = request.getParameter("username");
        String password = request.getParameter("password");

        // Hard-coded moderator login
        if (username.equals("admin") && password.equals("admin123")) {

            HttpSession session = request.getSession();
            session.setAttribute("moderator", username);

            response.sendRedirect("moderator_dashboard.jsp");
            return;
        }

        request.setAttribute("error", "Invalid credentials.");
        request.getRequestDispatcher("moderatorLogin.html").forward(request, response);
    }
}
