<%@ page contentType="text/html;charset=UTF-8" %>
<%@ page import="com.profrate.model.Professor, java.util.List" %>
<!DOCTYPE html>
<html>
<head>
    <title>Professors</title>
</head>
<body>

<h2>Add New Professor</h2>
<form action="professors" method="post">
    Professor Name: <input type="text" name="professorName" required><br><br>
    Department: <input type="text" name="department" required><br><br>
    <button type="submit">Add Professor</button>
</form>

<hr>

<h2>Professor List</h2>
<%
    List<Professor> professors = (List<Professor>) request.getAttribute("professors");
    if (professors != null && !professors.isEmpty()) {
        for (Professor p : professors) {
%>
            <p>
                ID: <%= p.getProfessorId() %><br>
                Name: <%= p.getProfessorName() %><br>
                Department: <%= p.getDepartment() %><br>
                <hr>
            </p>
<%
        }
    } else {
%>
        <p>No professors found</p>
<%
    }
%>

</body>
</html>