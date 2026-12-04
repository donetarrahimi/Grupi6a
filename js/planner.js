// INTERACTIVE MAP

let map;

const locations = [
    ["Paris, France", 48.8566, 2.3522],
    ["Versailles, France", 48.8049, 2.1204],
    ["Nice, France", 43.7102, 7.2620],
    ["Èze, France", 43.7275, 7.3619],

    ["Milan, Italy", 45.4642, 9.1900],
    ["Como, Italy", 45.8081, 9.0852],
    ["Bellagio, Italy", 45.9870, 9.2610],
    ["Venice, Italy", 45.4408, 12.3155],

    ["Salzburg, Austria", 47.8095, 13.0550],
    ["Bad Ischl, Austria", 47.7110, 13.6230],
    ["Hallstatt, Austria", 47.5622, 13.6493],
    ["Vienna, Austria", 48.2082, 16.3738]
];

if (typeof L !== "undefined") {

    map = L.map("map").setView([46.5, 9.5], 5);

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution: "&copy; OpenStreetMap contributors",
            maxZoom: 19
        }
    ).addTo(map);

    locations.forEach(function(location) {

        L.marker([location[1], location[2]])
            .addTo(map)
            .bindPopup(location[0]);

    });

} else {

    document.getElementById("map").textContent =
        "The map requires an internet connection.";

}


// FORM ELEMENTS

const tripForm = document.getElementById("tripForm");

const destination = document.getElementById("destination");

const departure = document.getElementById("departure");

const returnDate = document.getElementById("returnDate");

const travelStyle = document.getElementById("travelStyle");

const itineraryList = document.getElementById("itineraryList");

const tripDetails = document.getElementById("tripDetails");

const saveMessage = document.getElementById("saveMessage");

let trip = null;

let activities = [];

let selectedDay = null;

let currentMonth = new Date().getMonth();

let currentYear = new Date().getFullYear();


// DATE HELPER

function formatDate(date) {

    const year = date.getFullYear();

    const month = String(date.getMonth() + 1).padStart(2, "0");

    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}

departure.min = formatDate(new Date());

returnDate.min = departure.min;


// DATE VALIDATION

departure.addEventListener("change", function() {

    returnDate.min = departure.value;

    if (returnDate.value < departure.value) {

        returnDate.value = departure.value;

    }

});


// DESTINATION MAP SELECTION

const cityCoordinates = {

    Paris: [48.8566, 2.3522],
    Nice: [43.7102, 7.2620],
    Milan: [45.4642, 9.1900],
    Venice: [45.4408, 12.3155],
    Vienna: [48.2082, 16.3738],
    Salzburg: [47.8095, 13.0550],
    Amsterdam: [52.3676, 4.9041],
    Brussels: [50.8503, 4.3517],
    Lucerne: [47.0502, 8.3093]

};

destination.addEventListener("change", function() {

    const coordinates = cityCoordinates[destination.value];

    if (map && coordinates) {

        map.flyTo(coordinates, 9);

    }

});


// SUGGESTED ACTIVITIES

const suggestions = {

    Paris: {
        culture: ["Visit Palais Garnier", "Explore Musée d'Orsay", "Visit the Louvre"],
        nature: ["Walk through Luxembourg Gardens", "Explore Jardin des Tuileries"],
        food: ["Visit Angelina Café", "Explore local bakeries"],
        adventure: ["Explore Montmartre", "Take a cycling tour"],
        relaxation: ["Enjoy a Seine river cruise", "Relax at a Parisian café"]
    },

    Vienna: {
        culture: ["Visit Vienna State Opera", "Explore Schönbrunn Palace", "Visit the Belvedere"],
        nature: ["Explore Schönbrunn Gardens", "Walk through Stadtpark"],
        food: ["Visit Café Gloriette", "Try traditional Austrian pastries"],
        adventure: ["Explore Prater", "Cycle along the Danube"],
        relaxation: ["Enjoy a traditional Viennese café", "Walk through the old town"]
    },

    Milan: {
        culture: ["Visit Milan Cathedral", "Explore Teatro alla Scala", "Visit Sforza Castle"],
        nature: ["Take a trip to Lake Como", "Explore Parco Sempione"],
        food: ["Try traditional Italian pasta", "Enjoy an aperitivo"],
        adventure: ["Explore the Lake Como area", "Discover Milan on foot"],
        relaxation: ["Enjoy a lakeside café", "Explore the Brera district"]
    },

    Nice: {
        culture: ["Explore the old town", "Visit the Matisse Museum"],
        nature: ["Visit Castle Hill", "Walk along the Mediterranean coast"],
        food: ["Explore Cours Saleya market", "Try local French cuisine"],
        adventure: ["Take a trip to Èze", "Explore coastal walking trails"],
        relaxation: ["Relax at the beach", "Walk along Promenade des Anglais"]
    },

    Venice: {
        culture: ["Visit St Mark's Basilica", "Explore Doge's Palace"],
        nature: ["Explore the Venetian lagoon", "Visit the island of Burano"],
        food: ["Try Venetian cicchetti", "Explore local cafés"],
        adventure: ["Visit Murano and Burano", "Explore Venice by water bus"],
        relaxation: ["Enjoy a canal-side café", "Walk through quiet Venetian streets"]
    },

    Salzburg: {
        culture: ["Visit Mozart's birthplace", "Explore Hohensalzburg Fortress"],
        nature: ["Explore Mirabell Gardens", "Take a trip to Hallstatt"],
        food: ["Try Austrian pastries", "Visit traditional cafés"],
        adventure: ["Explore nearby mountain trails", "Visit the Salzkammergut region"],
        relaxation: ["Walk along the Salzach River", "Enjoy the old town"]
    },

    Amsterdam: {
        culture: ["Visit the Rijksmuseum", "Explore the Van Gogh Museum"],
        nature: ["Walk through Vondelpark", "Explore nearby countryside"],
        food: ["Try Dutch pancakes", "Explore local markets"],
        adventure: ["Take a cycling tour", "Visit Haarlem"],
        relaxation: ["Enjoy a canal cruise", "Visit a canal-side café"]
    },

    Brussels: {
        culture: ["Visit Grand Place", "Explore the Magritte Museum"],
        nature: ["Walk through Brussels Park", "Explore the Botanical Garden"],
        food: ["Try Belgian waffles", "Visit a chocolate shop"],
        adventure: ["Take a trip to Ghent", "Explore Bruges"],
        relaxation: ["Enjoy a café in the city centre", "Walk through historic streets"]
    },

    Lucerne: {
        culture: ["Visit Chapel Bridge", "Explore the old town"],
        nature: ["Explore Lake Lucerne", "Visit Mount Rigi"],
        food: ["Try Swiss chocolate", "Enjoy traditional Swiss cuisine"],
        adventure: ["Explore nearby hiking trails", "Visit Mount Pilatus"],
        relaxation: ["Enjoy a lake cruise", "Walk along the waterfront"]
    }

};


// CREATE ITINERARY

tripForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (returnDate.value < departure.value) {

        alert("The return date cannot be before departure.");

        return;

    }

    const start = new Date(departure.value + "T12:00:00");

    const end = new Date(returnDate.value + "T12:00:00");

    const days = Math.round(
        (Date.parse(returnDate.value) - Date.parse(departure.value))
        / 86400000
    ) + 1;

    if (days > 60) {

        alert("Please select a trip of 60 days or fewer.");

        return;

    }

    if (activities.length > 0 &&
        !confirm("Create a new itinerary and replace the current activities?")) {

        return;

    }

    trip = {
        destination: destination.value,
        departure: departure.value,
        returnDate: returnDate.value,
        style: travelStyle.value
    };

    activities = [];

    const citySuggestions =
        suggestions[trip.destination][trip.style];

    const day = new Date(start);

    let index = 0;

    while (day <= end) {

        let activity;

        if (index === 0) {

            activity = "Arrival and exploring " + trip.destination;

        } else {

            activity =
                citySuggestions[(index - 1) % citySuggestions.length];

        }

        activities.push({

            date: formatDate(day),

            text: activity

        });

        day.setDate(day.getDate() + 1);

        index++;

    }

    currentMonth = start.getMonth();

    currentYear = start.getFullYear();

    selectedDay = trip.departure;

    renderCalendar();

    renderItinerary();

    saveMessage.textContent = "";

    document.getElementById("calendarSection")
        .scrollIntoView({ behavior: "smooth" });

});


// INTERACTIVE CALENDAR

function renderCalendar() {

    const calendarDays = document.getElementById("calendarDays");

    const monthYear = document.getElementById("monthYear");

    calendarDays.innerHTML = "";

    const firstDay = new Date(currentYear, currentMonth, 1);

    const totalDays = new Date(
        currentYear,
        currentMonth + 1,
        0
    ).getDate();

    const emptyDays = (firstDay.getDay() + 6) % 7;

    monthYear.textContent = firstDay.toLocaleDateString(
        "en-US",
        {
            month: "long",
            year: "numeric"
        }
    );

    for (let i = 0; i < emptyDays; i++) {

        calendarDays.appendChild(document.createElement("span"));

    }

    for (let day = 1; day <= totalDays; day++) {

        const button = document.createElement("button");

        const date = formatDate(
            new Date(currentYear, currentMonth, day)
        );

        button.textContent = day;

        button.className = "calendar-day";

        button.type = "button";

        button.setAttribute("aria-label", date);

        if (date === formatDate(new Date())) {

            button.classList.add("today");

        }

        if (trip &&
            date >= trip.departure &&
            date <= trip.returnDate) {

            button.classList.add("travel-day");

        }

        if (date === selectedDay) {

            button.classList.add("selected");

        }

        button.addEventListener("click", function() {

            selectedDay = date;

            renderCalendar();

        });

        calendarDays.appendChild(button);

    }

    document.getElementById("selectedDate").textContent =
        selectedDay
        ? "Selected date: " + selectedDay
        : "Select a date to add an activity.";

}


// PREVIOUS MONTH

document.getElementById("prevMonth")
    .addEventListener("click", function() {

        currentMonth--;

        if (currentMonth < 0) {

            currentMonth = 11;

            currentYear--;

        }

        renderCalendar();

    });


// NEXT MONTH

document.getElementById("nextMonth")
    .addEventListener("click", function() {

        currentMonth++;

        if (currentMonth > 11) {

            currentMonth = 0;

            currentYear++;

        }

        renderCalendar();

    });


// DISPLAY ITINERARY

function renderItinerary() {

    itineraryList.innerHTML = "";

    if (trip) {

        tripDetails.textContent =
            trip.destination + " | " +
            trip.departure + " — " +
            trip.returnDate;

    } else {

        tripDetails.textContent = "Your next adventure awaits.";

    }

    activities.sort(function(a, b) {

        return a.date.localeCompare(b.date);

    });

    activities.forEach(function(activity, index) {

        const item = document.createElement("div");

        item.className = "itinerary-item";

        const content = document.createElement("div");

        const date = document.createElement("h4");

        date.textContent = activity.date;

        const description = document.createElement("p");

        description.textContent = activity.text;

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-activity";

        deleteButton.textContent = "×";

        deleteButton.setAttribute("aria-label", "Delete activity");

        deleteButton.addEventListener("click", function() {

            activities.splice(index, 1);

            renderItinerary();

            saveMessage.textContent = "Unsaved changes.";

        });

        content.appendChild(date);

        content.appendChild(description);

        item.appendChild(content);

        item.appendChild(deleteButton);

        itineraryList.appendChild(item);

    });

}


// ADD CUSTOM ACTIVITY

document.getElementById("activityForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const input = document.getElementById("activityInput");

        if (!selectedDay) {

            alert("Please select a date on the calendar first.");

            return;

        }

        if (input.value.trim() === "") {

            return;

        }

        activities.push({

            date: selectedDay,

            text: input.value.trim()

        });

        input.value = "";

        renderItinerary();

        saveMessage.textContent = "Unsaved changes.";

    });


// DAY TRIP ROUTES

const routes = {

    como: {

        title: "Milan → Como → Bellagio",

        transport: "Train + ferry",

        steps: [
            "Morning: Travel from Milan to Como.",
            "Midday: Explore Como and enjoy lunch by the lake.",
            "Afternoon: Take a ferry to Bellagio.",
            "Evening: Return to Milan, depending on ferry schedules."
        ]

    },

    bratislava: {

        title: "Vienna → Bratislava",

        transport: "Train",

        steps: [
            "Morning: Take a train from Vienna to Bratislava.",
            "Midday: Explore the old town and local cafés.",
            "Afternoon: Visit Bratislava Castle.",
            "Evening: Return to Vienna."
        ]

    },

    monaco: {

        title: "Nice → Èze → Monaco",

        transport: "Bus + train",

        steps: [
            "Morning: Travel from Nice to Èze.",
            "Midday: Explore the medieval village.",
            "Afternoon: Continue to Monaco and explore Monte Carlo.",
            "Evening: Return to Nice."
        ]

    },

    bruges: {

        title: "Brussels → Ghent → Bruges",

        transport: "Train",

        steps: [
            "Morning: Take a train to Ghent.",
            "Midday: Explore the historic centre.",
            "Afternoon: Continue to Bruges.",
            "Evening: Return to Brussels."
        ]

    },

    burano: {

        title: "Venice → Murano → Burano",

        transport: "Water bus",

        steps: [
            "Morning: Travel to Murano.",
            "Midday: Discover traditional glass craftsmanship.",
            "Afternoon: Explore Burano's colourful streets.",
            "Evening: Return to Venice."
        ]

    },

    hallstatt: {

        title: "Salzburg → Bad Ischl → Hallstatt",

        transport: "Public transport",

        steps: [
            "Morning: Travel from Salzburg to Bad Ischl.",
            "Midday: Explore the historic spa town.",
            "Afternoon: Continue to Hallstatt.",
            "Evening: Return to Salzburg if connections allow."
        ]

    }

};


// OPEN ROUTE MODAL

const routeModal = document.getElementById("routeModal");

let activeRoute = null;

document.querySelectorAll(".route-btn")
    .forEach(function(button) {

        button.addEventListener("click", function() {

            activeRoute = routes[button.dataset.route];

            document.getElementById("modalTitle").textContent =
                activeRoute.title;

            document.getElementById("modalTransport").textContent =
                activeRoute.transport;

            const details = document.getElementById("modalDetails");

            details.innerHTML = "";

            activeRoute.steps.forEach(function(step) {

                const paragraph = document.createElement("p");

                paragraph.className = "route-step";

                paragraph.textContent = step;

                details.appendChild(paragraph);

            });

            routeModal.showModal();

        });

    });


// CLOSE MODAL

document.getElementById("closeModal")
    .addEventListener("click", function() {

        routeModal.close();

    });


// ADD ROUTE TO ITINERARY

document.getElementById("addRoute")
    .addEventListener("click", function() {

        if (!activeRoute) {

            return;

        }

        if (!selectedDay) {

            routeModal.close();

            alert("Select a date on your calendar first.");

            document.getElementById("calendarSection")
                .scrollIntoView({ behavior: "smooth" });

            return;

        }

        activities.push({

            date: selectedDay,

            text: activeRoute.title

        });

        renderItinerary();

        routeModal.close();

        saveMessage.textContent = "Route added. Unsaved changes.";

        document.getElementById("calendarSection")
            .scrollIntoView({ behavior: "smooth" });

    });


// SAVE TRIP

document.getElementById("saveTrip")
    .addEventListener("click", function() {

        if (!trip && activities.length === 0) {

            saveMessage.textContent = "Create an itinerary first.";

            return;

        }

        try {

            localStorage.setItem(
                "wanderlistTrip",
                JSON.stringify({
                    trip: trip,
                    activities: activities
                })
            );

            saveMessage.textContent = "Your trip has been saved!";

        } catch (error) {

            saveMessage.textContent = "Unable to save your trip.";

        }

    });


// LOAD SAVED TRIP

function loadTrip() {

    try {

        const savedTrip = localStorage.getItem("wanderlistTrip");

        if (!savedTrip) {

            return;

        }

        const data = JSON.parse(savedTrip);

        trip = data.trip;

        activities = data.activities || [];

        if (trip) {

            destination.value = trip.destination;

            departure.value = trip.departure;

            returnDate.value = trip.returnDate;

            returnDate.min = trip.departure;

            travelStyle.value = trip.style;

            selectedDay = trip.departure;

            const date = new Date(trip.departure + "T12:00:00");

            currentMonth = date.getMonth();

            currentYear = date.getFullYear();

        }

    } catch (error) {

        saveMessage.textContent = "Unable to load the saved trip.";

    }

}


// CLEAR TRIP

document.getElementById("clearTrip")
    .addEventListener("click", function() {

        if (!confirm("Are you sure you want to clear your itinerary?")) {

            return;

        }

        trip = null;

        activities = [];

        selectedDay = null;

        try {

            localStorage.removeItem("wanderlistTrip");

        } catch (error) {

            saveMessage.textContent = "Unable to remove saved data.";

        }

        tripForm.reset();

        returnDate.min = departure.min;

        renderCalendar();

        renderItinerary();

        saveMessage.textContent = "";

    });


// INITIALISE PAGE

loadTrip();

renderCalendar();

renderItinerary();