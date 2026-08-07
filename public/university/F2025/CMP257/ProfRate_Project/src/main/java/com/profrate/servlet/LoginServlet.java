package com.profrate.servlet;

import com.profrate.dao.UserDAO;
import com.profrate.model.User;

import jakarta.servlet.*;
import jakarta.servlet.http.*;
import jakarta.servlet.annotation.*;

import java.io.IOException;

public class LoginServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        // Show login page
        RequestDispatcher rd = request.getRequestDispatcher("login.html");
        rd.forward(request, response);
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        System.out.println("\n===== LOGIN SERVLET =====");

        String email = request.getParameter("Email");
        String password = request.getParameter("Password");

        System.out.println("Email = " + email);
        System.out.println("Password = " + password);

        UserDAO dao = new UserDAO();
        User user = dao.login(email, password);

        if (user != null) {
            System.out.println("LOGIN SUCCESS!");

            HttpSession session = request.getSession();
            session.setAttribute("user", user);


            response.sendRedirect("index.html");
        } else {
            System.out.println("LOGIN FAILED!");
            response.sendRedirect("login.html?error=1");
        }
    }
}
