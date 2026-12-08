function searchTrain() {

    let trainNumber = document.getElementById("trainNumber").value;

    let message = document.getElementById("message");

    if (trainNumber === "") {
        message.innerText = "Please enter a train number";
        return;
    }

    if (!/^\d{5}$/.test(trainNumber)) {
        message.innerText = "Enter a valid 5-digit train number";
        return;
    }

    message.innerText = "";

    // Sample demonstration data
    document.getElementById("trainName").innerText =
        "Demo Train " + trainNumber;

    document.getElementById("trainRoute").innerText =
        "Chennai → Coimbatore";

    document.getElementById("speed").innerText =
        "65 km/h";

    document.getElementById("delay").innerText =
        "25 min";

    document.getElementById("scheduled").innerText =
        "10:30 AM";

    document.getElementById("predicted").innerText =
        "10:55 AM";

    document.getElementById("reason").innerText =
        "Possible signal-related delay";

}