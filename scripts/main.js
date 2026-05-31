// Shared JavaScript for the TSU project. Adds dynamic year and contact form confirmation behavior.

document.addEventListener('DOMContentLoaded', function () {
  var yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  var contactForm = document.getElementById('contactForm');
  var response = document.getElementById('formResponse');

  if (contactForm && response) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var formData = new FormData(contactForm);
      var name = formData.get('fullName');
      var email = formData.get('email');
      if (!name || !email) {
        response.textContent = 'Please provide your name and email address to send the message.';
        response.style.color = '#b00020';
        return;
      }
      response.textContent = 'Thank you, ' + name + '. Your message has been received and will be reviewed by TSU contacts.';
      response.style.color = '#125c99';
      contactForm.reset();
    });
  }
});
