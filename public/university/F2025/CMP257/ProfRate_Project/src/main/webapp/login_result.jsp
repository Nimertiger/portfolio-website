<%@ page session="true" %>
<!DOCTYPE html>
<html>
<head>
    <title>Login Result</title>
</head>
<body>

<%
    Boolean success = (Boolean) request.getAttribute("success");
    if (success != null && success) {
%>

<h2>Login Successful!</h2>
<a href="courseList">Go to Courses</a>

<% } else { %>

<h2>Login Failed</h2>
<a href="login.html">Try again</a>

<% } %>

</body>
</html>
