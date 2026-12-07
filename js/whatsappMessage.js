document.getElementById("whatsappForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("waName").value;
    let email = document.getElementById("waEmail").value;
    let message = document.getElementById("waMessage").value;

    let phone = "923355141959"; // Your WhatsApp number (no +, no spaces)

    let text = `Hello, my name is ${name}%0AEmail: ${email}%0AMessage: ${message}`;

    let url = `https://wa.me/${phone}?text=${text}`;
    window.open(url, "_blank");
});
