
const form = document.querySelector("#eventForm");
const type = document.querySelector("#type");
const codeContainer = document.querySelector("#codeContainer");
const codeLabel = document.querySelector("#codeLabel");
const code = document.querySelector("#code");
const errors = document.querySelector("#errors");
const ticket = document.querySelector("#ticket");
const ticketInfo = document.querySelector("#ticketInfo");
const eventDate = document.querySelector("#eventDate");

// Set the earliest available event date to tomorrow
function setMinimumDate() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const year = tomorrow.getFullYear();
    const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const day = String(tomorrow.getDate()).padStart(2, "0");

    eventDate.min = `${year}-${month}-${day}`;
}

setMinimumDate();

// Change the input depending on the selected type
type.addEventListener("change", function () {
    code.value = "";
    errors.textContent = "";
    ticket.hidden = true;

    code.removeAttribute("pattern");
    code.removeAttribute("minlength");
    code.removeAttribute("maxlength");

    if (type.value === "student") {
        codeContainer.hidden = false;
        codeLabel.textContent = "Student I#";
        code.placeholder = "Enter 9-digit student I#";
        code.inputMode = "numeric";
        code.required = true;

        code.setAttribute("pattern", "[0-9]{9}");
        code.setAttribute("minlength", "9");
        code.setAttribute("maxlength", "9");

    } else if (type.value === "guest") {
        codeContainer.hidden = false;
        codeLabel.textContent = "Access Code";
        code.placeholder = "Enter access code";
        code.inputMode = "text";
        code.required = true;

        code.setAttribute("pattern", "EVENT131");
        code.setAttribute("minlength", "8");
        code.setAttribute("maxlength", "8");

    } else {
        codeContainer.hidden = true;
        code.required = false;
    }
});

// Validate the form
form.addEventListener("submit", function (event) {
    event.preventDefault();

    errors.textContent = "";
    ticket.hidden = true;

    setMinimumDate();

    const messages = [];

    const firstName = document.querySelector("#firstName").value.trim();
    const lastName = document.querySelector("#lastName").value.trim();
    const email = document.querySelector("#email");
    const selectedDate = eventDate.value;

    if (firstName === "") {
        messages.push("Please enter your first name.");
    }

    if (lastName === "") {
        messages.push("Please enter your last name.");
    }

    if (!email.value.trim() || !email.validity.valid) {
        messages.push("Please enter a valid email address.");
    }

    if (!selectedDate || selectedDate < eventDate.min) {
        messages.push("Please select a date later than today.");
    }

    if (type.value === "") {
        messages.push("Please choose Student or Guest.");
    }

    if (type.value === "student") {
        if (!/^\d{9}$/.test(code.value)) {
            messages.push("Student I# must contain exactly 9 digits.");
        }
    }

    if (type.value === "guest") {
        if (code.value !== "EVENT131") {
            messages.push("Invalid access code.");
        }
    }

    // Display errors below the form
    if (messages.length > 0) {
        messages.forEach(function (message) {
            const paragraph = document.createElement("p");
            paragraph.textContent = message;
            errors.appendChild(paragraph);
        });

        return;
    }

    // Create the event ticket
    const chosenDate = new Date(selectedDate + "T00:00:00");

    ticketInfo.textContent = "";

    const details = [
        "Name: " + firstName + " " + lastName,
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
