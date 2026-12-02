// Find the lightbulb button by its ID
const overlayBtn = document.getElementById('overlay-btn');

// Find the <body> tag
const bodyElement = document.body;

// Only attach the click listener if #overlay-btn exists on this page
if (overlayBtn) {
    overlayBtn.addEventListener('click', function () {
        // Toggle the dark overlay off and on
        bodyElement.classList.toggle('no-overlay');
    });
}

// Grab the <form name="contacts"> element
const contactForm = document.forms['contacts'];

// Validate that the Full Name input is not empty before submitting
function validateForm(event) {
    // Stop page reload so our JavaScript check runs first
    event.preventDefault();

    // Read the fullName field value and remove extra spaces
    let nameValue = document.forms['contacts']['fullName'].value.trim();

    // Show a popup alert if the name field is empty
    if (nameValue === '') {
        alert('Name must be filled out');
        return false;
    }

    // Check remaining HTML constraints (email format, dropdown choice, message length)
    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return false;
    }

    // Log the valid name and show a confirmation popup
    console.log('Full Name entered:', nameValue);
    alert('Thank you, ' + nameValue + '! Form sent!.');
    contactForm.reset();
    return true;
}

// Attach validateForm to the form submit event if the form is present
if (contactForm) {
    contactForm.addEventListener('submit', validateForm);
}



// // Find the lightbulb button by its ID
// const overlayBtn = document.getElementById('overlay-btn');

// // Find the <body> tag in shop.html
// const bodyElement = document.body;

// //the addEventListener will wait for the users to click it
// overlayBtn.addEventListener('click', function() {
  
//   // toggle the overlay off
//   bodyElement.classList.toggle('no-overlay');
  
// });

// const contactForm = document.forms['contacts'];

// // Function that checks whether the Full Name field is empty
// function validateForm(event) {
//     event.preventDefault(); // Stop page reload when submitting

//     // Access the "fullName" input inside <form name="contacts">
//     let nameValue = document.forms['contacts']['fullName'].value.trim();

//     if (nameValue === '') {
//         alert('Name must be filled out');
//         return false;
//     }

//     // Let HTML check the remaining fields (email, dropdown, message)
//     if (!contactForm.checkValidity()) {
//         contactForm.reportValidity();
//         return false;
//     }

//     console.log('Full Name entered:', nameValue);
//     alert('Thank you, ' + nameValue + '! Form sent!.');
//     contactForm.reset();
//     return true;
// }

// // Connect validateForm to the form's submit event
// if (contactForm) {
//     contactForm.addEventListener('submit', validateForm);
// }