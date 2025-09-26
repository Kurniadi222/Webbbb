async function getStock() {
  const url = "https://blox-fruit-stock-fruit.p.rapidapi.com/";
  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-host": "blox-fruit-stock-fruit.p.rapidapi.com",
      "x-rapidapi-key": "de9f86a304mshf42a0dd4dccfce4p1e7b5bjsn4e1104777e3a" // ganti dgn key kamu
    }
  };

  try {
    const response = await fetch(url, options);
    const result = await response.json();

    const tbody = document.querySelector("#stockTable tbody");
    tbody.innerHTML = "";

    result.forEach((fruit, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${fruit.Name}</td>
        <td>${fruit.Price}</td>
        <td>${fruit.Robux}</td>
      `;
      tbody.appendChild(row);
    });

  } catch (error) {
    console.error(error);
    document.querySelector("#stockTable tbody").innerHTML =
      "<tr><td colspan='4'>⚠️ Gagal mengambil data</td></tr>";
  }
}

function startCountdown() {
  // dealer stock reset tiap 4 jam (08:00, 12:00, 16:00, 20:00, dst.)
  function getNextReset() {
    const now = new Date();
    const next = new Date(now);
    next.setMinutes(0,0,0);
    while ((next - now) <= 0 || (next.getHours() % 4 !== 0)) {
      next.setHours(next.getHours() + 1);
    }
    return next;
  }

  function updateCountdown() {
    const now = new Date();
    const resetTime = getNextReset();
    const diff = resetTime - now;

    const h = String(Math.floor(diff / (1000*60*60))).padStart(2,"0");
    const m = String(Math.floor((diff % (1000*60*60)) / (1000*60))).padStart(2,"0");
    const s = String(Math.floor((diff % (1000*60)) / 1000)).padStart(2,"0");

    document.getElementById("countdown").innerText =
      `⏳ Reset Stock dalam: ${h}:${m}:${s}`;
  }

  setInterval(updateCountdown, 1000);
}

getStock();
startCountdown();