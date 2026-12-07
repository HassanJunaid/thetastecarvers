document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let data = {
        name: name.value,
        phone: phone.value,
        email: email.value || "N/A",
        address: address.value,
        servings: servings.value,
        dish: dish.value,
        time: time.value || "Not specified"
    };

    let message =
`*Sunday Breakfast Order - The Taste Carvers*
Name: ${data.name}
Contact: ${data.phone}
Email: ${data.email}
Address: ${data.address}
Servings: ${data.servings}
Dish: ${data.dish}
Delivery Time: ${data.time}`;

    let encodedMessage = encodeURIComponent(message);

    let businessNumber = "923355141959";

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    const mobileURL = `whatsapp://send?phone=${businessNumber}&text=${encodedMessage}`;
    const webURL = `https://web.whatsapp.com/send?phone=${businessNumber}&text=${encodedMessage}`;

    if (isMobile) {
        window.location.href = mobileURL;
    } else {
        window.open(webURL, "_blank", "noopener");
    }
});