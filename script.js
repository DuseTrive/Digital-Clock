function gettime() {
    // Update the HTML element
    let hrs = document.getElementById('hrs');
    let min = document.getElementById('min');
    let sec = document.getElementById('sec');
    let mis = document.getElementById('mis');

    // GET current time 
    let currentTime = new Date();
    let mils = currentTime.getMilliseconds() /10 | 0; // get two digitd in milliseconds
    
    // pass the data to html also add 0 infont if the value is <10
    hrs.textContent = (currentTime.getHours()<10?"0":"") + currentTime.getHours();
    min.textContent = (currentTime.getMinutes()<10?"0":"") + currentTime.getMinutes();
    sec.textContent = (currentTime.getSeconds()<10?"0":"") + currentTime.getSeconds();
    mis.textContent = (mils<10?"0":"") + mils;

    // update date section
    let day = document.getElementById('day');
    let dat = document.getElementById('date');
    let mon = document.getElementById('month');
    let yea = document.getElementById('year');

    // use list to store names of the days and call the name based on day value from 0-6
    const weekday = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    day.textContent = weekday[currentTime.getDay()] + ",";

    // pass date number and add 0 in front if the value is less than 10
    dat.textContent = (currentTime.getDate()<10?"0":"") + currentTime.getDate();

    // use list to store names of the months and call the name based on day value from 0-11
    const monthNames = ["January", "February", "March", "April", "May", "June","July", "August", "September", "October", "November","December"];
    mon.textContent = monthNames[currentTime.getMonth()];

    //set year
    yea.textContent = currentTime.getFullYear();

  }


// refresh every 10 ms so the hundredths-of-a-second field keeps up
setInterval(gettime, 10);
