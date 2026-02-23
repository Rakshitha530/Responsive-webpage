// DOM Manipulation
document.getElementById("changeTextBtn").addEventListener("click", function () {
    document.getElementById("bannerText").innerText = "You Clicked the Button!";
});

// Form Validation
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let errorMsg = document.getElementById("errorMsg");

    if (name === "" || email === "") {
        errorMsg.innerText = "All fields are required!";
    } else if (!email.includes("@")) {
        errorMsg.innerText = "Enter a valid email!";
    } else {
        errorMsg.style.color = "green";
        errorMsg.innerText = "Form submitted successfully!";
    }
});