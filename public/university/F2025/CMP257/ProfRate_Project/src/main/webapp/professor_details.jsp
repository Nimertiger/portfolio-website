<%@ page import="com.profrate.model.*" %>
<%@ page import="java.util.*" %>

<!DOCTYPE html>
<html>
<head>
    <title>Professor Details</title>
    <link rel="stylesheet" href="css/Styles.css">
</head>
<body>

<header class="navbar">
  <div class="nav-container">
    <div class="logo">PROFRATE</div>

    <nav class="nav-links">
      <a href="index.html">Home</a>
      <a class="active">Find Professor</a>
    </nav>
  </div>
</header>

<section class="results">

    <%
        Professor prof = (Professor) request.getAttribute("professor");
        List<Review> reviews = (List<Review>) request.getAttribute("reviews");
    %>

    <h2><%= prof.getProfessorName() %></h2>
    <p>Department: <%= prof.getDepartment() %></p>

    <h3>Reviews</h3>

<%
    if (reviews == null || reviews.isEmpty()) {
%>
    <p>No reviews found for this professor.</p>
<%
    } else {
%>

<ul class="review-list">
<% for (Review r : reviews) { %>
    <li class="review-item">
        <strong>Clarity:</strong> <%= r.getClarity() %>/5<br>
        <strong>Difficulty:</strong> <%= r.getDifficulty() %>/5<br>
        <strong>Helpfulness:</strong> <%= r.getHelpfulness() %>/5<br>
        <strong>Workload:</strong> <%= r.getWorkload() %>/5<br>
        <strong>Grading:</strong> <%= r.getGrading() %>/5<br>
        <strong>Comment:</strong> <%= r.getComment() %><br>
        <small><%= r.getReviewDate() %></small>
    </li>
<% } %>
</ul>

<% } %>


</section>

</body>
</html>
