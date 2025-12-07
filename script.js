function updateTime() {
    let date = new Date();

    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let day = date.getDate() + 1 ;
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();

    // Display static info
    document.getElementById("full-date").innerHTML = "Today Date: " + date;
    document.getElementById("year").innerHTML = "Year: " + year;
    document.getElementById("month").innerHTML = "Month: " + month;
    document.getElementById("day").innerHTML = "Day: " + day;
    document.getElementById("hour").innerHTML = "Hour: " + hours;
    document.getElementById("minute").innerHTML = "Minutes: " + minutes;
    document.getElementById("second").innerHTML = "Seconds: " + seconds;

    // Live Time (HH:MM:SS)
    let liveTime = 
        (hours < 10 ? "0" + hours : hours) + ":" +
        (minutes < 10 ? "0" + minutes : minutes) + ":" +
        (seconds < 10 ? "0" + seconds : seconds);

    document.getElementById("live-time").innerHTML = "Live Time: " + liveTime;
}

// Update every second
setInterval(updateTime, 1000);

// Call once immediately
updateTime();

