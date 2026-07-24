const form = document.getElementById("tripForm");
const tripContainer = document.getElementById("tripContainer");
const message = document.getElementById("message");
const search = document.getElementById("search");

let editId = null;

// Load trips when page opens
window.onload = loadTrips;

// ---------------- GET ----------------

async function loadTrips() {
    try {
        const response = await fetch("/trips");
        const trips = await response.json();
        displayTrips(trips);
    } catch (error) {
        console.error(error);
    }
}

// ---------------- DISPLAY ----------------

function displayTrips(trips) {

    tripContainer.innerHTML = "";
    document.getElementById("totalTrips").innerHTML = trips.length;

document.getElementById("plannedTrips").innerHTML =
trips.filter(t => t.status === "Planned").length;

document.getElementById("ongoingTrips").innerHTML =
trips.filter(t => t.status === "Ongoing").length;

document.getElementById("completedTrips").innerHTML =
trips.filter(t => t.status === "Completed").length;

    trips.forEach(trip => {

        tripContainer.innerHTML += `
        <div class="trip-card">

            <h3>${trip.destination}</h3>

            <p><strong>Start:</strong> ${trip.start_date}</p>

            <p><strong>End:</strong> ${trip.end_date}</p>

            <p><strong>Budget:</strong> ₹${trip.budget}</p>

            <p><strong>Transport:</strong> ${trip.transport}</p>

            <p><strong>Status:</strong> ${trip.status}</p>

            <p>${trip.notes}</p>

            <button onclick="editTrip(${trip.id})">
                ✏ Edit
            </button>

            <button onclick="deleteTrip(${trip.id})">
                🗑 Delete
            </button>

        </div>
        `;
    });

}

// ---------------- ADD / UPDATE ----------------

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const trip = {

        destination: document.getElementById("destination").value,

        start_date: document.getElementById("start_date").value,

        end_date: document.getElementById("end_date").value,

        budget: document.getElementById("budget").value,

        transport: document.getElementById("transport").value,

        status: document.getElementById("status").value,

        notes: document.getElementById("notes").value

    };

    let url = "/trips";
    let method = "POST";

    if (editId !== null) {
        url = `/trips/${editId}`;
        method = "PUT";
    }

    try {

        const response = await fetch(url, {

            method: method,

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(trip)

        });

        const result = await response.json();

        message.innerHTML = result.message;
        message.style.color = "lime";

        form.reset();

        editId = null;

        loadTrips();

    } catch (error) {

        message.innerHTML = "Something went wrong!";
        message.style.color = "red";

    }

});

// ---------------- DELETE ----------------

async function deleteTrip(id) {

    if (!confirm("Delete this trip?")) {
        return;
    }

    await fetch(`/trips/${id}`, {

        method: "DELETE"

    });

    loadTrips();

}

// ---------------- EDIT ----------------

async function editTrip(id) {

    const response = await fetch("/trips");

    const trips = await response.json();

    const trip = trips.find(t => t.id === id);

    document.getElementById("destination").value = trip.destination;
    document.getElementById("start_date").value = trip.start_date;
    document.getElementById("end_date").value = trip.end_date;
    document.getElementById("budget").value = trip.budget;
    document.getElementById("transport").value = trip.transport;
    document.getElementById("status").value = trip.status;
    document.getElementById("notes").value = trip.notes;

    editId = id;

}

// ---------------- SEARCH ----------------

search.addEventListener("keyup", async () => {

    const response = await fetch("/trips");

    const trips = await response.json();

    const filtered = trips.filter(trip =>
        trip.destination.toLowerCase().includes(search.value.toLowerCase())
    );

    displayTrips(filtered);

});