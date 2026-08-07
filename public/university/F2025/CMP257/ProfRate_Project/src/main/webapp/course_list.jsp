<%@ page import="java.util.*, com.profrate.model.Course" %>
<!DOCTYPE html>
<html>
<head>
    <title>Courses</title>
</head>
<body>

<h2>All Courses</h2>

<%
    List<Course> list = (List<Course>) request.getAttribute("courses");
    if (list != null && !list.isEmpty()) {
%>

<ul>
    <% for (Course c : list) { %>
        <li>
            <a href="courseDetails?id=<%= c.getCourseId() %>">
                <%= c.getCourseCode() %> - <%= c.getCourseName() %>
            </a>
        </li>
    <% } %>
</ul>

<% } else { %>
    <p>No courses found</p>
<% } %>

</body>
</html>
