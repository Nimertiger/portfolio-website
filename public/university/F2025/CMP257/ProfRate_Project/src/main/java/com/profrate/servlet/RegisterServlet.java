package com.profrate.servlet;

import com.profrate.dao.UserDAO;
import com.profrate.model.User;

import jakarta.servlet.*;
import jakarta.servlet.http.*;
import jakarta.servlet.annotation.*;

import java.io.IOException;

public class RegisterServlet extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws ServletException, IOException {

        RequestDispatcher rd = req.getRequestDispatcher("signup.html");
        rd.forward(req, resp);
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        System.out.println("\n===== REGISTER SERVLET =====");

        String name = request.getParameter("username");
        String email = request.getParameter("email");
        String password = request.getParameter("password");

        System.out.println("Name: " + name);
        System.out.println("Email: " + email);
        System.out.println("Password: " + password);

        User user = new User(0, name, email, password, "student");

        UserDAO dao = new UserDAO();

        if (dao.register(user)) {
            System.out.println("REGISTER SUCCESS!");
            response.sendRedirect("login.html?registered=1");
        } else {
            System.out.println("REGISTER FAILED!");
            response.sendRedirect("signup.html?error=1");
        }
    }
}
