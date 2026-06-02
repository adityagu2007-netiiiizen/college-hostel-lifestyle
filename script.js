const jokes = [
    "I study for 10 minutes and take a 2-hour break.",
    "Assignment due tomorrow? Perfect time to start today!",
    "College WiFi is faster when you don't need it.",
    "Attendance is temporary, memories are forever.",
    "Group project means one works and four get marks."
];

function showJoke() {
    const random = Math.floor(Math.random() * jokes.length);
    document.getElementById("joke").innerText = jokes[random];
}
