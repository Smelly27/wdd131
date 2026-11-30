
const form = document.querySelector("#eventForm");
const type = document.querySelector("#type");
const codeContainer = document.querySelector("#codeContainer");
const codeLabel = document.querySelector("#codeLabel");
const code = document.querySelector("#code");
const errors = document.querySelector("#errors");
const ticket = document.querySelector("#ticket");
const ticketInfo = document.querySelector("#ticketInfo");
const eventDate = document.querySelector("#eventDate");

// Show the correct input based on registration type
type.addEventListener("change", function () {
    code.value = "";
    errors.textContent = "";
    ticket.hidden = true;

    if (type.value === "student") {
        codeContainer.hidden = false;
        codeLabel.textContent = "Student I#";
        code.placeholder = "Enter your 9-digit student I#";
        code.inputMode = "numeric";
        code.required = true;
    } else if (type.value === "guest") {
        codeContainer.hidden = false;
        codeLabel.textContent = "Access Code";
        code.placeholder = "Enter event access code";
        code.inputMode = "text";
        code.required = true;
    } else {
        codeContainer.hidden = true;
        code.required = false;
    }
});

// Validate the form when submitted
form.addEventListener("submit", function (event) {
    event.preventDefault();

    errors.textContent = "";
    ticket.hidden = true;

    const messages = [];
    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email");
    const selectedDate = eventDate.value;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const chosenDate = new Date(selectedDate + "T00:00:00");

    if (name === "") {
        messages.push("Please enter your full name.");
    }

    if (email.value.trim() === "" || !email.validity.valid) {
        messages.push("Please enter a valid email address.");
    }

    if (!selectedDate || chosenDate <= today) {
        messages.push("Please select a date later than today.");
    }

    if (type.value === "") {
        messages.push("Please select Student or Guest.");
    }

    if (type.value === "student") {
        if (!/^\d{9}$/.test(code.value.trim())) {
            messages.push("Student I# must contain exactly 9 digits.");
        }
    }

    if (type.value === "guest") {
        if (code.value.trim() !== "EVENT131") {
            messages.push("Invalid access code.");
        }
    }

    // Display validation errors
    if (messages.length > 0) {
        messages.forEach(function (message) {
            const paragraph = document.createElement("p");
            paragraph.textContent = message;
            errors.appendChild(paragraph);
        });

        return;
    }

    // Display ticket information
    ticketInfo.textContent = "";

    const details = [
        "Name: " + name,
        "Email: " + email.value,
        "Event Date: " + chosenDate.toLocaleDateString(),
        "Ticket Type: " + (type.value === "student" ? "Student" : "Guest"),
        "Status: Registration Successful!"
    ];

    details.forEach(function (detail) {
        const paragraph = document.createElement("p");
        paragraph.textContent = detail;
        ticketInfo.appendChild(paragraph);
    });

    ticket.hidden = false;
});
