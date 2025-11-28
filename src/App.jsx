import React, { useCallback, useState } from "react";
import EventList from "./EventList";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function App() {
  const [bookedEvent, setBookedEvent] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  const handleBookEvent = useCallback((eventName) => {
    console.log("Booking function RUN for:", eventName);
    if (!selectedDate) {
      alert("Please select a date first!");
      return;
    }
    setBookedEvent(`${eventName} on ${selectedDate.toDateString()}`);
  }, [selectedDate]);

  console.log("Parent rendered");

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2>Event Booking Portal</h2>

      <div style={{ marginBottom: "10px" }}>
        <label>Select Date: </label>
        <DatePicker
          selected={selectedDate}
          onChange={(date) => setSelectedDate(date)}
          minDate={new Date()}
          placeholderText="Pick a date"
        />
      </div>

      <EventList onBook={handleBookEvent} />

      {bookedEvent && (
        <h3 style={{ marginTop: "20px" }}>✅ You booked: {bookedEvent}</h3>
      )}
    </div>
  );
}
