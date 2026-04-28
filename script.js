document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. HERO IMAGE SLIDER LOGIC
    // ==========================================
    const slides = document.querySelectorAll(".slide");
    let currentSlide = 0;

    // Function to handle automatic sliding
    function nextSlide() {
        // Remove 'active' class from current slide
        slides[currentSlide].classList.remove("active");
        
        // Move to the next slide, loop back to 0 if at the end
        currentSlide = (currentSlide + 1) % slides.length;
        
        // Add 'active' class to the new slide
        slides[currentSlide].classList.add("active");
    }

    // Change slide every 3000 milliseconds (3 seconds)
    setInterval(nextSlide, 3000);

    // ==========================================
    // 2. REAL 3-DAY COUNTDOWN TIMER LOGIC
    // ==========================================
    
    /* Define a FIXED START DATE in code. 
      You can change the date string below to the exact date/time you launch.
      Format: "Month DD, YYYY HH:MM:SS"
    */
    const fixedStartDateString = "April 28, 2026 08:00:00";
    const startDate = new Date(fixedStartDateString).getTime();
    
    // Add 3 days (72 hours) to the start date to get the End Date
    // 3 days * 24 hours * 60 minutes * 60 seconds * 1000 milliseconds
    const endDate = startDate + (3 * 24 * 60 * 60 * 1000);

    // DOM Elements for Timer
    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    // Function to calculate and update timer
    function updateCountdown() {
        const now = new Date().getTime();
        const timeRemaining = endDate - now;

        // If the countdown is over, keep it at 00:00:00:00
        if (timeRemaining <= 0) {
            daysEl.innerText = "00";
            hoursEl.innerText = "00";
            minutesEl.innerText = "00";
            secondsEl.innerText = "00";
            return;
        }

        // Time calculations
        const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

        // Update DOM and add leading zeros if less than 10
        daysEl.innerText = days < 10 ? "0" + days : days;
        hoursEl.innerText = hours < 10 ? "0" + hours : hours;
        minutesEl.innerText = minutes < 10 ? "0" + minutes : minutes;
        secondsEl.innerText = seconds < 10 ? "0" + seconds : seconds;
    }

    // Update timer every second
    setInterval(updateCountdown, 1000);
    
    // Call once immediately to prevent 1-second delay on page load
    updateCountdown();
});