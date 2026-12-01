const capacity = 40;

const originalPassengers = {
    S1: 20,
    S2: 30,
    S3: 15,
    S4: 35
};

let passengers = { ...originalPassengers };

function updateCoach(coach) {
    const count = passengers[coach];
    const percentage = (count / capacity) * 100;

    document.getElementById("count-" + coach).textContent = count;

    document.getElementById("percent-" + coach).textContent =
        percentage.toFixed(1);

    document.getElementById("bar-" + coach).style.width =
        percentage + "%";

    const bar = document.getElementById("bar-" + coach);

    if (percentage >= 80) {
        bar.style.background = "#dc2626";
    } else if (percentage >= 50) {
        bar.style.background = "#f59e0b";
    } else {
        bar.style.background = "#16a34a";
    }
}

function changePassengers(coach, amount) {
    const newCount = passengers[coach] + amount;

    if (newCount < 0) {
        alert("No passengers available to exit!");
        return;
    }

    if (newCount > capacity) {
        alert("This coach is full!");
        return;
    }

    passengers[coach] = newCount;
    updateCoach(coach);
}

function recommendCoach() {
    let leastCrowded = "S1";

    for (let coach in passengers) {
        if (passengers[coach] < passengers[leastCrowded]) {
            leastCrowded = coach;
        }
    }

    const percentage =
        (passengers[leastCrowded] / capacity) * 100;

    document.getElementById("recommendation").textContent =
        leastCrowded + " is the least crowded coach with " +
        percentage.toFixed(1) + "% occupancy.";
}

function simulateActivity() {
    for (let coach in passengers) {
        const movement = Math.floor(Math.random() * 7) - 3;

        passengers[coach] += movement;

        if (passengers[coach] < 0) {
            passengers[coach] = 0;
        }

        if (passengers[coach] > capacity) {
            passengers[coach] = capacity;
        }

        updateCoach(coach);
    }

    recommendCoach();
}

function resetSimulation() {
    passengers = { ...originalPassengers };

    for (let coach in passengers) {
        updateCoach(coach);
    }

    document.getElementById("recommendation").textContent =
        "Passenger counts have been reset.";
}

for (let coach in passengers) {
    updateCoach(coach);
}
