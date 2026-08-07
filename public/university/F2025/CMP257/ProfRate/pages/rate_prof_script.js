function handleFormSubmit(event) {
  event.preventDefault(); 

  const course = document.getElementById("course-code").value;
  const rating = document.getElementById("quality-teaching").value;
  const review = document.getElementById("review").value;

  alert(` Thank you for rating!\n\nCourse: ${course}\nTeaching Quality: ${rating}/10\nReview: ${review}`);
  
  event.target.reset(); 
}