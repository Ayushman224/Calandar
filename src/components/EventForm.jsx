export default function EventForm({
  evTitle, setEvTitle,
  evDate, setEvDate,
  evStart, setEvStart,
  evEnd, setEvEnd,
  evDesc, setEvDesc,
  addEvent
}) {
  return (
    <form className="event-form" onSubmit={addEvent}>
      <h3>Add Event</h3>
      <input 
        type="text" 
        placeholder="Title" 
        value={evTitle} 
        onChange={(e) => setEvTitle(e.target.value)} 
        required 
      />
      <input 
        type="date" 
        value={evDate} 
        onChange={(e) => setEvDate(e.target.value)} 
        required 
      />
      <input 
        type="time" 
        value={evStart} 
        onChange={(e) => setEvStart(e.target.value)} 
        required 
      />
      <input 
        type="time" 
        value={evEnd} 
        onChange={(e) => setEvEnd(e.target.value)} 
        required 
      />
      <textarea 
        placeholder="Description" 
        value={evDesc} 
        onChange={(e) => setEvDesc(e.target.value)} 
      />
      <button type="submit">Add Event</button>
    </form>
  );
}
