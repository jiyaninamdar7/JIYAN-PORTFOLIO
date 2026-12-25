

const contactBtn = document.getElementById("contactBtn");

contactBtn.addEventListener("click", function () {
    const phoneNumber = "919405802943";

    const message = "Hello Jiyan! I am interested in getting a website created.";

    const whatsappURL = "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
});
