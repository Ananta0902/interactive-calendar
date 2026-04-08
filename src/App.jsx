import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./App.css";

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDay(year, month) {
  const d = new Date(year, month, 1).getDay();
  return (d + 6) % 7;
}

export default function App() {
  const today = new Date();

  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [notes, setNotes] = useState("");

  // 🔥 NEW: flip direction
  const [direction, setDirection] = useState(0);

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDay(year, month);

  useEffect(() => {
    const saved = localStorage.getItem("notes");
    if (saved) setNotes(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", notes);
  }, [notes]);

  const handleDateClick = (day) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(day);
      setEndDate(null);
    } else {
      if (day < startDate) {
        setEndDate(startDate);
        setStartDate(day);
      } else {
        setEndDate(day);
      }
    }
  };

  const isInRange = (day) => {
    return startDate && endDate && day >= startDate && day <= endDate;
  };

  // 🔥 UPDATED: flip logic
  const changeMonth = (dir) => {
    if (dir === "prev") {
      setDirection(-1);
      if (month === 0) {
        setMonth(11);
        setYear(year - 1);
      } else setMonth(month - 1);
    } else {
      setDirection(1);
      if (month === 11) {
        setMonth(0);
        setYear(year + 1);
      } else setMonth(month + 1);
    }

    setStartDate(null);
    setEndDate(null);
  };

  return (
    <div className="container">
      <div className="calendar">

        {/* Spiral */}
        <div className="spiral">
          {Array.from({ length: 18 }).map((_, i) => (
            <div key={i} className="dot"></div>
          ))}
        </div>

        {/* Image Section */}
        <div className="image-section">
          <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" />

          <div className="white-cut"></div>

          <div className="blue-curve">
            <div className="month-text">
              <p>{year}</p>
              <h2>
                {new Date(year, month).toLocaleString("default", {
                  month: "long",
                })}
              </h2>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="bottom">

          {/* Notes */}
          <div className="notes">
            <h3>Notes</h3>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Write notes..."
            />
          </div>

          {/* Calendar Grid */}
          <div className="grid-section">

            {/* Header */}
            <div className="header">
              <button onClick={() => changeMonth("prev")}>◀</button>
              <h2>
                {new Date(year, month).toLocaleString("default", {
                  month: "long",
                  year: "numeric",
                })}
              </h2>
              <button onClick={() => changeMonth("next")}>▶</button>
            </div>

            {/* Days */}
            <div className="days">
              {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d, i) => (
                <div key={d} className={i >= 5 ? "weekend" : ""}>
                  {d}
                </div>
              ))}
            </div>

            {/* 🔥 FLIP ANIMATION WRAPPER */}
            <motion.div
              key={month + "-" + year}
              initial={{ rotateY: direction * 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: direction * -90, opacity: 0 }}
              transition={{ duration: 0.4 }}
              style={{ transformStyle: "preserve-3d" }}
              className="dates"
            >
              {/* Empty spaces */}
              {Array.from({ length: firstDay }).map((_, i) => (
                <div key={i}></div>
              ))}

              {/* Dates */}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;

                const isStart = day === startDate;
                const isEnd = day === endDate;
                const inRange = isInRange(day);

                const dayIndex = (firstDay + i) % 7;
                const isWeekend = dayIndex === 5 || dayIndex === 6;

                const isToday =
                  day === today.getDate() &&
                  month === today.getMonth() &&
                  year === today.getFullYear();

                return (
                  <motion.div
                    key={day}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleDateClick(day)}
                    className={`date
                      ${isStart || isEnd ? "selected" : ""}
                      ${inRange ? "range" : ""}
                      ${isStart ? "start" : ""}
                      ${isEnd ? "end" : ""}
                      ${isToday ? "today" : ""}
                      ${isWeekend ? "weekend" : ""}
                    `}
                  >
                    {day}
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Selected Range */}
            {startDate && endDate && (
              <p className="selected-text">
                Selected: {startDate} → {endDate}
              </p>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}