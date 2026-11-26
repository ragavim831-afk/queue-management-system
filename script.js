
let tokenNumber = 0;
let waitingPatients = 0;

document.getElementById("bookingForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("patientName").value;
    let service = document.getElementById("service").value;
    let date = document.getElementById("date").value;

    tokenNumber++;
    waitingPatients++;

    let token = "T-" + String(tokenNumber).padStart(3, "0");

    document.getElementById("result").innerHTML =
        "Booking Successful!<br>" +
        "Patient: " + name +
        "<br>Service: " + service +
        "<br>Date: " + date +
        "<br>Your Token: " + token;

    document.getElementById("waitingCount").innerText =
        waitingPatients;

    document.getElementById("bookingForm").reset();
});
