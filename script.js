const api = "http://10.181.229.202/data";

async function update() {

    try {

        const response = await fetch(api + "?t=" + Date.now(), { cache: "no-store" });
        const data = await response.json();

        document.getElementById("temp").innerText = data.Temperature + " °C";
        document.getElementById("hum").innerText = data.Humidity + " %";
        document.getElementById("volt").innerText = data.Voltage + " V";
        document.getElementById("curr").innerText = data.Current + " A";
        document.getElementById("power").innerText = data.Power + " W";
        document.getElementById("moist").innerText = data.Moisture;

        document.getElementById("pump").innerText = data.Pump ? "ON" : "OFF";
        document.getElementById("cleaner").innerText = data.Cleaner ? "ON" : "OFF";

        document.getElementById("rain").className = "status " + (data.Rain ? "green" : "red");
        document.getElementById("day").className = "status " + (data.DayNight ? "green" : "red");

    }

    catch (e) {
        console.log("Waiting for ESP...");
    }

}

setInterval(update, 500);
update();