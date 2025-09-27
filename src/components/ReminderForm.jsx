export default function ReminderForm({
  remTitle, setRemTitle,
  remDate, setRemDate,
  remTime, setRemTime,
  addReminder
}) {
  return (
    <form className="reminder-form" onSubmit={addReminder}>
      <h3>Add Reminder</h3>
      <input 
        type="text" 
        placeholder="Title" 
        value={remTitle} 
        onChange={(e) => setRemTitle(e.target.value)} 
        required 
      />
      <input 
        type="date" 
        value={remDate} 
        onChange={(e) => setRemDate(e.target.value)} 
        required 
      />
      <input 
        type="time" 
        value={remTime} 
        onChange={(e) => setRemTime(e.target.value)} 
        required 
      />
      <button type="submit">Add Reminder</button>
    </form>
  );
}
