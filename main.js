// Find the lightbulb button by its ID
const overlayBtn = document.getElementById('overlay-btn');

// Find the <body> tag in shop.html
const bodyElement = document.body;

//the addEventListener will wait for the users to click it
overlayBtn.addEventListener('click', function() {
  
  // toggle the overlay off
  bodyElement.classList.toggle('no-overlay');
  
});

const contactForm = document.forms['contacts'];

// Only run on the contact page where <form name="contacts"> exists
if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
        // Grab the name input, feedback box, and other fields
        const fullNameInput = document.getElementById('full-name');
        const fullName = fullNameInput.value.trim(); // Remove spaces so "   " counts as empty
        const feedback = document.getElementById('form-feedback');

        // Check if the name field is empty
        if (fullName === "") {
            event.preventDefault(); // Stop form submission when name is blank
            alert("Name must be filled out!")
            // feedback.textContent = 'Please enter your full name before submitting.';
            // feedback.className = 'form-feedback error';
            // fullNameInput.focus(); // Put the cursor back inside the name box
            return;
        }

        // Optional: check the other fields using HTML5 constraint validation
        if (!contactForm.checkValidity()) {
            event.preventDefault();
            contactForm.reportValidity(); // Show built-in browser messages for email, dropdown, or message
            return;
        }

        // Prevent page reload for demo purposes and show a friendly confirmation
        event.preventDefault();
        feedback.textContent = 'Thanks, ' + fullName + '! Your message has been submitted 🌸';
        feedback.className = 'form-feedback success';
        contactForm.reset();
    });
}