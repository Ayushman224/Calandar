export default function Calendar({ events, currentDate, setCurrentDate, setEvDate, setRemDate }) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const endOfMonth = new Date(year, month + 1, 0);

  const days = [];
  const firstDay = new Date(year, month, 1).getDay();

  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={"empty" + i} className="cell empty"></div>);
  }

  // Actual days
  for (let i = 1; i <= endOfMonth.getDate(); i++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
    const dayEvents = events.filter((ev) => ev.date === dateStr);

    const today = new Date();
    const isToday = 
      year === today.getFullYear() && 
      month === today.getMonth() && 
      i === today.getDate();

    days.push(
      <div 
        key={i} 
        className={`cell ${isToday ? "today" : ""}`} 
        onClick={() => { setEvDate(dateStr); setRemDate(dateStr); }}
      >
        <div>{i}</div>
        {dayEvents.map((ev, idx) => (
          <div key={idx} className="event" title={ev.desc}>
            {ev.title} ({ev.start}-{ev.end})
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="calendar-header">
        <button onClick={() => setCurrentDate(new Date(year, month - 1, 1))}>◀</button>
        <span>{currentDate.toLocaleString("default", { month: "long" })} {year}</span>
        <button onClick={() => setCurrentDate(new Date(year, month + 1, 1))}>▶</button>
      </div>

      <div className="day-header">Sun</div>
      <div className="day-header">Mon</div>
      <div className="day-header">Tue</div>
      <div className="day-header">Wed</div>
      <div className="day-header">Thu</div>
      <div className="day-header">Fri</div>
      <div className="day-header">Sat</div>

      {days}
    </>
  );
}
