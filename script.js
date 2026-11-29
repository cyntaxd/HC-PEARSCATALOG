function goToPage() {
  const page = document.getElementById("nav-select").value;

  if (page) {
    window.location.href = page;
  }
}


const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
function weekDay () {
  const today = new Date();
  const dayIndex = today.getDay();
  const dayName = weekdays[dayIndex];
  document.getElementById('weekday').textContent = dayName;
}
weekDay();