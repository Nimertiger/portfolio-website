<%@ page import="com.profrate.model.*, java.util.*" %>
<!DOCTYPE html>
<html>
<head>
    <title>Course Details</title>
</head>
<body>

<%
    Course course = (Course) request.getAttribute("course");
    List<Review> reviews = (List<Review>) request.getAttribute("reviews");
%>

<h2><%= course.getCourseName() %> (<%= course.getCourseCode() %>)</h2>

<h3>Reviews</h3>

<% if (reviews != null && !reviews.isEmpty()) { %>

    <% for (Review r : reviews) { %>
        <p>
            Rating: <%= r.getRating() %>/5<br>
            Comment: <%= r.getComment() %><br>
            <hr>
        </p>
    <% } %>

<% } else { %>
    <p>No reviews yet</p>
<% } %>

<h3>Add Review</h3>
<form action="addReview" method="post">
    <input type="hidden" name="course_id" value="<%= course.getCourseId() %>">

    Rating:
    <select name="rating">
        <option>1</option>
        <option>2</option>
        <option>3</option>
        <option>4</option>
        <option>5</option>
    </select>

    Comment:
    <textarea name="comment"></textarea>

    <button type="submit">Submit Review</button>
</form>

</body>
</html>
