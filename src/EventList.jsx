import React, { memo } from "react";

function EventList({ onBook }) {
  console.log("Child component rendered");

  const events = ["Music Fest", "Coding Workshop", "Food Carnival"];

  return (
    <div>
      <h3>Available Events</h3>

      {events.map((event) => (
        <button
          key={event}
          onClick={() => onBook(event)}
          style={{
            margin: "10px",
            padding: "10px",
            background: "skyblue",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Book {event}
        </button>
      ))}
    </div>
  );
}

export default memo(EventList);
