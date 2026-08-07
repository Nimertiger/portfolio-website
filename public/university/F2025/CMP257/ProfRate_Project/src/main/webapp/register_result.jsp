<!DOCTYPE html>
<html>
<head>
    <title>Registration Result</title>
</head>
<body>

<%
    Boolean success = (Boolean) request.getAttribute("success");
%>

<% if (success != null && success) { %>
    <h2>Account Created Successfully!</h2>
    <a href="login.html">Login Now</a>

<% } else { %>
    <h2>Error: Email already exists</h2>
    <a href="signup.html">Try Again</a>
<% } %>

</body>
</html>
