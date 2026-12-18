
// Get HTML elements

const donationForm = document.getElementById("donationForm");
const requestForm = document.getElementById("requestForm");
const foodList = document.getElementById("foodList");

// Store donation information

let donations = JSON.parse(
    localStorage.getItem("donations") || "[]"
);

let requests = JSON.parse(
    localStorage.getItem("requests") || "[]"
);

// Display food donations

function displayFood() {

    foodList.innerHTML = "";

    const available = donations.filter(
        item => item.status === "Available"
    );

    if (available.length === 0) {
        foodList.innerHTML =
            "<p>No food donations available.</p>";
    }

    available.forEach((item) => {

        const card = document.createElement("div");
        card.className = "food-card";

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = item.food;

        const info = document.createElement("p");
        info.textContent =
            "Donor: " + item.donor +
            " | Type: " + item.donorType;

        const quantity = document.createElement("p");
        quantity.textContent =
            "Quantity: " + item.quantity + " meals";

        const location = document.createElement("p");
        location.textContent =
            "Location: " + item.location;

        const expiry = document.createElement("p");
        expiry.textContent =
            "Best before: " +
            new Date(item.expiry).toLocaleString();

        const status = document.createElement("p");
        status.textContent = "Status: " + item.status;

        const button = document.createElement("button");
        button.textContent = "Schedule Collection";

        button.addEventListener("click", () => {
            item.status = "Collected";

            localStorage.setItem(
                "donations",
                JSON.stringify(donations)
            );

            updateDashboard();
            displayFood();

            alert("Collection scheduled successfully!");
        });

        details.append(
            title, info, quantity,
            location, expiry, status, button
        );

        card.appendChild(details);
        foodList.appendChild(card);

    });
}

// Register a food donation

donationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const expiryDate = new Date(
        document.getElementById("expiry").value
    );

    if (expiryDate <= new Date()) {
        alert("Please enter a future expiry date.");
        return;
    }

    const donation = {

        id: Date.now(),

        donor: document.getElementById("donor").value,

        donorType: document.getElementById("donorType").value,

        food: document.getElementById("food").value,

        quantity: Number(
            document.getElementById("quantity").value
        ),

        foodType: document.getElementById("foodType").value,

        location: document.getElementById("location").value,

        expiry: document.getElementById("expiry").value,

        status: "Available"

    };

    donations.push(donation);

    localStorage.setItem(
        "donations",
        JSON.stringify(donations)
    );

    alert("Food donation registered successfully!");

    donationForm.reset();

    displayFood();
    updateDashboard();

});

// Register food request

requestForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const request = {

        organization:
            document.getElementById("orgName").value,

        contact:
            document.getElementById("contact").value,

        food:
            document.getElementById("requestedFood").value,

        people:
            Number(document.getElementById("people").value),

        location:
            document.getElementById("requestLocation").value

    };

    requests.push(request);

    localStorage.setItem(
        "requests",
        JSON.stringify(requests)
    );

    alert("Food request submitted successfully!");

    requestForm.reset();

    updateDashboard();

});

// Dashboard information

function updateDashboard() {

    document.getElementById("totalDonations").textContent =
        donations.length;

    document.getElementById("totalMeals").textContent =
        donations.reduce(
            (total, item) => total + item.quantity, 0
        );

    document.getElementById("totalRequests").textContent =
        requests.length;

    document.getElementById("completed").textContent =
        donations.filter(
            item => item.status === "Collected"
        ).length;

}

// Load saved information

displayFood();
updateDashboard();
