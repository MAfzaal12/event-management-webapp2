// Initial Events

let events = [

{
    name: "Web Development Workshop",
    date: "2026-08-15",
    description: "Learn HTML, CSS and JavaScript."
},

{
    name: "AI Seminar",
    date: "2026-07-10",
    description: "Latest trends in Artificial Intelligence."
},

{
    name: "Programming Contest",
    date: "2025-01-10",
    description: "Competitive coding event."
}

];

const eventContainer =
document.getElementById("eventContainer");

const eventForm =
document.getElementById("eventForm");

const warning =
document.getElementById("warning");

const searchInput =
document.getElementById("searchInput");

// Display Events

function displayEvents(data){

    eventContainer.innerHTML = "";

    data.forEach((event,index)=>{

        const card =
        document.createElement("div");

        card.classList.add("event-card");

        const today = new Date();

        const eventDate =
        new Date(event.date);

        if(eventDate < today){

            card.classList.add("past");

        }else{

            card.classList.add("upcoming");

        }

        card.innerHTML = `

        <h3>${event.name}</h3>

        <p>
        <strong>Date:</strong>
        ${event.date}
        </p>

        <p>
        ${event.description}
        </p>

        <button
        class="delete-btn"
        onclick="deleteEvent(${index})">
        Delete
        </button>

        `;

        eventContainer.appendChild(card);

    });

}

// Delete Event

function deleteEvent(index){

    events.splice(index,1);

    displayEvents(events);

}

// Add Event

eventForm.addEventListener("submit",

function(e){

    e.preventDefault();

    const name =
    document.getElementById("eventName").value;

    const date =
    document.getElementById("eventDate").value;

    const description =
    document.getElementById("eventDescription").value;

    if(
        name === "" ||
        date === "" ||
        description === ""
    ){

        warning.innerText =
        "Please fill all fields.";

        return;

    }

    warning.innerText = "";

    events.push({

        name:name,
        date:date,
        description:description

    });

    // Sort By Date

    events.sort((a,b)=>

        new Date(a.date)
        -
        new Date(b.date)

    );

    displayEvents(events);

    eventForm.reset();

});

// Search Event

searchInput.addEventListener("keyup",

function(){

    const searchValue =
    this.value.toLowerCase();

    const filteredEvents =

    events.filter(event =>

        event.name
        .toLowerCase()
        .includes(searchValue)

        ||

        event.date
        .includes(searchValue)

    );

    displayEvents(filteredEvents);

});

// Initial Load

events.sort((a,b)=>

    new Date(a.date)
    -
    new Date(b.date)

);

displayEvents(events);