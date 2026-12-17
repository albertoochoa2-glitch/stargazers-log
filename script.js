
fetch("events.json")
  .then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return response.json();
  })
  .then(events => {
    if (!Array.isArray(events)) {
      throw new Error("Invalid events.json format");
    }

    const list = document.getElementById("starred");

    events.forEach(event => {
      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    });
  })
  .catch(error => {
    console.error("Could not load starred repositories:", error);
    document.getElementById("starred").textContent =
      "Could not load starred repositories.";
  });
