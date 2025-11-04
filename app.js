let carlist = [];

function add() {
  let company = document.getElementById("company-name").value.trim();
  let vehicle = document.getElementById("vehicle-name").value.trim();
  let color = document.getElementById("color").value.trim();
  let CC = document.getElementById("CC").value.trim();
  let year = document.getElementById("year").value.trim();

  if (!company || !vehicle || !color || !CC || !year) {
    showMessage("Please fill all fields!", "red");
    return;
  }

  let car = { company, vehicle, color, CC, year };
  carlist.push(car);
  showMessage("Car added successfully!", "green");

  clearInputs();
}

function showallcars(list = carlist) {
  let display = document.getElementById("display-area");

  display.classList.add("fade-out");

  setTimeout(() => {
    display.innerHTML = "";

    if (list.length === 0) {
      display.innerHTML = "<p>No cars found.</p>";
    } else {
      let table = document.createElement("table");
      table.innerHTML = `
        <tr>
          <th>Company</th>
          <th>Vehicle</th>
          <th>Color</th>
          <th>CC</th>
          <th>Year</th>
          <th>Action</th>
        </tr>
      `;

      list.forEach((car, index) => {
        let row = document.createElement("tr");
        row.innerHTML = `
          <td>${car.company}</td>
          <td>${car.vehicle}</td>
          <td>${car.color}</td>
          <td>${car.CC}</td>
          <td>${car.year}</td>
          <td><button class="delete-btn" onclick="deleteCar(${index})">Delete</button></td>
        `;
        table.appendChild(row);
      });

      display.appendChild(table);


      const rows = display.querySelectorAll("tr");
      rows.forEach((row, i) => {
        setTimeout(() => {
          row.classList.add("show");
        }, i * 80);
      });
    }

    
    display.classList.remove("fade-out");
    display.classList.add("fade-in");
  }, 300);
}

function deleteCar(index) {
  carlist.splice(index, 1);
  showMessage("🗑️ Car deleted successfully!", "orange");
  showallcars();
}

function clearInputs() {
  document.getElementById("company-name").value = "";
  document.getElementById("vehicle-name").value = "";
  document.getElementById("color").value = "";
  document.getElementById("CC").value = "";
  document.getElementById("year").value = "";
}

function clearall() {
  clearInputs();
  document.getElementById("display-area").innerHTML = "";
  showMessage("🔄 Fields cleared!", "#1d2b64");
}

function showMessage(msg, color) {
  let display = document.getElementById("display-area");
  display.innerHTML = `<p style="color:${color}; font-weight:600;">${msg}</p>`;
  setTimeout(() => (display.innerHTML = ""), 2000);
}

function searchCar() {
  let query = document.getElementById("search").value.toLowerCase();
  let filtered = carlist.filter(
    (car) =>
      car.company.toLowerCase().includes(query) ||
      car.vehicle.toLowerCase().includes(query)
  );
  showallcars(filtered);
}

document.getElementById("mode-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const modeBtn = document.getElementById("mode-toggle");
  modeBtn.textContent = document.body.classList.contains("dark")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});
