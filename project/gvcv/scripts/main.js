// 1. SELECT HTML ELEMENTS
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const yearElement = document.querySelector("#current-year");

// 2. DISPLAY CURRENT YEAR
function displayYear() {
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

displayYear();

// 3. RESPONSIVE NAVIGATION
function toggleNavigation() {
    navigation.classList.toggle("open");

    const isOpen = navigation.classList.contains("open");

    menuButton.setAttribute("aria-expanded", isOpen);

    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    menuButton.textContent = isOpen ? "✕" : "☰";
}

if (menuButton && navigation) {
    menuButton.addEventListener("click", toggleNavigation);
}

// 4. VOLUNTEER OPPORTUNITY OBJECTS AND ARRAY
const opportunities = [
    {
        name: "Reading Support",
        category: "Education",
        description: "Help children practise reading and develop literacy skills.",
        availability: "Weekdays"
    },
    {
        name: "Homework Assistance",
        category: "Education",
        description: "Support children with school assignments and revision.",
        availability: "Weekends"
    },
    {
        name: "Child Mentorship",
        category: "Mentorship",
        description: "Encourage confidence, teamwork and personal development.",
        availability: "Flexible"
    },
    {
        name: "Community Drives",
        category: "Community",
        description: "Help organize educational material and essential supply drives.",
        availability: "Flexible"
    }
];

// 5. DISPLAY OPPORTUNITIES USING ARRAY METHODS
function displayOpportunities() {
    const opportunityList = document.querySelector("#opportunity-list");

    if (!opportunityList) {
        return;
    }

    const educationPrograms = opportunities.filter(
        (item) => item.category === "Education"
    );

    const programHTML = opportunities.map((item) => `
        <article class="opportunity-item">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <p><strong>Category:</strong> ${item.category}</p>
            <p><strong>Availability:</strong> ${item.availability}</p>
        </article>
    `);

    opportunityList.innerHTML = programHTML.join("");

    console.log(`Total opportunities: ${opportunities.length}`);
    console.log(`Education opportunities: ${educationPrograms.length}`);

    educationPrograms.forEach((item) => {
        console.log(`Education program: ${item.name}`);
    });
}

displayOpportunities();

// 6. VOLUNTEER FORM AND LOCAL STORAGE
const volunteerForm = document.querySelector("#volunteer-form");
const formMessage = document.querySelector("#form-message");

// Retrieve previously saved volunteer records
function getVolunteerRecords() {
    const savedRecords = localStorage.getItem("gvcv-volunteers");

    if (savedRecords) {
        return JSON.parse(savedRecords);
    }

    return [];
}

// Save a new volunteer record
function saveVolunteer(volunteer) {
    const records = getVolunteerRecords();

    records.push(volunteer);

    localStorage.setItem(
        "gvcv-volunteers",
        JSON.stringify(records)
    );
}

// Handle form submission
function handleVolunteerSubmission(event) {
    event.preventDefault();

    const name = document.querySelector("#fullname").value.trim();
    const email = document.querySelector("#email").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const program = document.querySelector("#program").value;
    const availability = document.querySelector("#availability").value;
    const message = document.querySelector("#message").value.trim();
    const consent = document.querySelector("#consent").checked;

    // CONDITIONAL BRANCHING
    if (!name || !email || !program || !availability || !message || !consent) {
        formMessage.textContent = "Please complete all required fields.";
        formMessage.style.color = "red";
        return;
    }

    if (message.length < 10) {
        formMessage.textContent = "Please enter at least 10 characters in your message.";
        formMessage.style.color = "red";
        return;
    }

    // OBJECT CONTAINING VOLUNTEER INFORMATION
    const volunteer = {
        name: name,
        email: email,
        phone: phone,
        program: program,
        availability: availability,
        message: message,
        date: new Date().toLocaleDateString()
    };

    // SAVE USING LOCAL STORAGE
    saveVolunteer(volunteer);

    formMessage.textContent =
        `Thank you, ${name}! Your volunteer interest has been saved on this device.`;

    formMessage.style.color = "green";

    volunteerForm.reset();

    console.log(`Saved volunteer: ${volunteer.name}`);
}

// LISTEN FOR FORM SUBMISSION
if (volunteerForm) {
    volunteerForm.addEventListener(
        "submit",
        handleVolunteerSubmission
    );
}

// 7. DISPLAY NUMBER OF SAVED VOLUNTEERS IN CONSOLE
function countSavedVolunteers() {
    const records = getVolunteerRecords();

    console.log(`Saved volunteer records: ${records.length}`);
}

countSavedVolunteers();