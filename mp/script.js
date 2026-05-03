function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

function showMessage() {
    alert("Message sent successfully!");
}
