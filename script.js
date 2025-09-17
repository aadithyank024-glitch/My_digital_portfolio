document.getElementById('contact-form').addEventListener('submit', function(event) {
  event.preventDefault();

  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  if (email && message) {
    alert('Thank you for your message! I will get back to you soon.');
    // Here you would typically send the data to a server or email service.
    // Example: sendEmail(email, message);
  } else {
    alert('Please fill in both fields.');
  }
});