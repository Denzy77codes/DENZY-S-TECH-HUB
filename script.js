// Explore Software Button
document.getElementById("exploreBtn").addEventListener("click", function () {

    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });

});


// Get Support Button
const supportBtn = document.getElementById("supportBtn");

supportBtn.addEventListener("click", function () {

    window.open(
        "https://wa.me/2347038517112",
        "_blank"
    );

});