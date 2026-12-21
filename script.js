
// Contact Form

document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    document.getElementById("result").innerHTML =
        "Thank you " + name + "! Your message is received.";

    console.log("Name: " + name);
    console.log("Email: " + email);
    console.log("Message: " + message);

    document.getElementById("contactForm").reset();

});
