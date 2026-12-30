document.getElementById("reportForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let issue = document.getElementById("issue").value;

    document.getElementById("response").innerText =
        "Thank you. Your concern has been recorded on this demo page.";

    this.reset();
});
const form = document.getElementById("reportForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("response").innerText =
        "Thank you! Your demo report has been submitted.";

    form.reset();
});
function showEmergency() {
    let confirmHelp = confirm(
        "Do you need emergency assistance?"
    );

    if (confirmHelp) {
        window.location.href = "tel:112";
    }
}
function getLocation() {

    const result = document.getElementById("locationResult");
    const mapLink = document.getElementById("mapLink");

    if (navigator.geolocation) {

        result.innerHTML = "Getting your location...";

        navigator.geolocation.getCurrentPosition(

            function(position) {

                let latitude = position.coords.latitude;
                let longitude = position.coords.longitude;

                result.innerHTML =
                    "Location detected successfully!";

                mapLink.href =
                    "https://www.google.com/maps?q=" +
                    latitude + "," + longitude;

                mapLink.style.display = "inline-block";
            },

            function() {
                result.innerHTML =
                    "Location permission denied or unavailable.";
            }
        );

    } else {
        result.innerHTML =
            "Location is not supported by this browser.";
    }
}
function addContact() {
    let name = document.getElementById("contactName").value;
    let number = document.getElementById("contactNumber").value;

    if (name === "" || number === "") {
        alert("Please enter all details!");
        return;
    }

    let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

    contacts.push({name: name, number: number});

    localStorage.setItem("contacts", JSON.stringify(contacts));

    showContacts();

    document.getElementById("contactName").value = "";
    document.getElementById("contactNumber").value = "";
}

function showContacts() {
    let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
    let list = document.getElementById("contactList");

    list.innerHTML = "";

    contacts.forEach(function(c, index) {
        let contact = document.createElement("p");
        contact.textContent = c.name + " - " + c.number + " ";

        let btn = document.createElement("button");
        btn.innerText = "Delete";

        btn.onclick = function() {
            contacts.splice(index, 1);
            localStorage.setItem("contacts", JSON.stringify(contacts));
            showContacts();
        };

        contact.appendChild(btn);
        list.appendChild(contact);
    });
}
showContacts();
function callEmergency() {
    let confirmCall = confirm("Do you need emergency assistance?");

    if (confirmCall) {
        window.location.href = "tel:112";
    }
}