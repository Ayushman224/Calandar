import { useState, useEffect } from "react";
import emailjs from "emailjs-com";
import "./index.css"; // using single css file

import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Calendar from "./components/Calendar";
import EventForm from "./components/EventForm";
import ReminderForm from "./components/ReminderForm";
import Popup from "./components/Popup";

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [user, setUser] = useState(localStorage.getItem("user") || "");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [events, setEvents] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [popups, setPopups] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());

  // Event form state
  const [evTitle, setEvTitle] = useState("");
  const [evDate, setEvDate] = useState("");
  const [evStart, setEvStart] = useState("");
  const [evEnd, setEvEnd] = useState("");
  const [evDesc, setEvDesc] = useState("");

  // Reminder form state
  const [remTitle, setRemTitle] = useState("");
  const [remDate, setRemDate] = useState("");
  const [remTime, setRemTime] = useState("");

  // Load saved events/reminders
  useEffect(() => {
    if (user) {
      const savedEvents = JSON.parse(localStorage.getItem(`events_${user}`)) || [];
      const savedReminders = JSON.parse(localStorage.getItem(`reminders_${user}`)) || [];
      setEvents(savedEvents);
      setReminders(savedReminders);
    }
  }, [user]);

  // Save events/reminders
  useEffect(() => {
    if (user) {
      localStorage.setItem(`events_${user}`, JSON.stringify(events));
      localStorage.setItem(`reminders_${user}`, JSON.stringify(reminders));
    }
  }, [events, reminders, user]);

  // Reminder check (auto popup when time reached)
  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      reminders.forEach((rem, idx) => {
        if (rem.triggered) return;
        const [year, month, day] = rem.date.split("-").map(Number);
        const [hours, minutes] = rem.time.split(":").map(Number);
        const remTimeObj = new Date(year, month - 1, day, hours, minutes);
        if (now >= remTimeObj) {
          setPopups((prev) => [...prev, `Reminder: ${rem.title}`]);
          setReminders((prev) =>
            prev.map((r, i) => (i === idx ? { ...r, triggered: true } : r))
          );
        }
      });
    };
    checkReminders();
    const interval = setInterval(checkReminders, 3000);
    return () => clearInterval(interval);
  }, [reminders]);

  // Auto-remove popup
  useEffect(() => {
    if (popups.length === 0) return;
    const timer = setTimeout(() => setPopups((prev) => prev.slice(1)), 5000);
    return () => clearTimeout(timer);
  }, [popups]);

  // Login
  const handleLogin = (e) => {
    e.preventDefault();
    if (email) {
      localStorage.setItem("user", email);
      setUser(email);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser("");
  };

  // Add Event + Popup + Email
  const addEvent = (e) => {
    e.preventDefault();
    const newEvent = { title: evTitle, date: evDate, start: evStart, end: evEnd, desc: evDesc };
    setEvents((prev) => [...prev, newEvent]);

    // Reset form
    setEvTitle(""); setEvDate(""); setEvStart(""); setEvEnd(""); setEvDesc("");

    // Popup immediately
    setPopups((prev) => [...prev, `Event: ${newEvent.title}`]);

    // Send email
    if (user) {
      emailjs
        .send(
          "service_n55lro7",
          "template_5dfh8hl",
          {
            message: `Event: ${newEvent.title} on ${newEvent.date} from ${newEvent.start} to ${newEvent.end}. Description: ${newEvent.desc}`,
            to_email: user,
          },
          "CE4npQW__4eMf4m7c"
        )
        .then(() => console.log("Event email sent"))
        .catch((err) => console.error("EmailJS error:", err));
    }
  };

  // Add Reminder + Popup + Email
  const addReminder = (e) => {
    e.preventDefault();
    const newRem = { title: remTitle, date: remDate, time: remTime, triggered: false };
    setReminders((prev) => [...prev, newRem]);

    // Reset form
    setRemTitle(""); setRemDate(""); setRemTime("");

    // Popup immediately
    setPopups((prev) => [...prev, `Reminder: ${newRem.title}`]);

    // Send email
    if (user) {
      emailjs
        .send(
          "service_n55lro7",
          "template_5dfh8hl",
          {
            message: `Reminder: ${newRem.title} on ${newRem.date} at ${newRem.time}`,
            to_email: user,
          },
          "CE4npQW__4eMf4m7c"
        )
        .then(() => console.log("Reminder email sent"))
        .catch((err) => console.error("EmailJS error:", err));
    }
  };

  if (!user) {
    return (
      <Login
        darkMode={darkMode}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        handleLogin={handleLogin}
      />
    );
  }

  return (
    <div className={darkMode ? "dark" : "day-mode"}>
      <Navbar user={user} handleLogout={handleLogout} darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className="app">
        <div className="calendar">
          <Calendar
            events={events}
            currentDate={currentDate}
            setCurrentDate={setCurrentDate}
            setEvDate={setEvDate}
            setRemDate={setRemDate}
          />
        </div>

        <div className="forms">
          <EventForm
            evTitle={evTitle} setEvTitle={setEvTitle}
            evDate={evDate} setEvDate={setEvDate}
            evStart={evStart} setEvStart={setEvStart}
            evEnd={evEnd} setEvEnd={setEvEnd}
            evDesc={evDesc} setEvDesc={setEvDesc}
            addEvent={addEvent}
          />

          <ReminderForm
            remTitle={remTitle} setRemTitle={setRemTitle}
            remDate={remDate} setRemDate={setRemDate}
            remTime={remTime} setRemTime={setRemTime}
            addReminder={addReminder}
          />
        </div>

        <div className="popup-container">
          {popups.map((p, idx) => <Popup key={idx} text={p} />)}
        </div>
      </div>
    </div>
  );
}










