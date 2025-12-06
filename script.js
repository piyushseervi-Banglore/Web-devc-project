const enableBtn = document.getElementById("enableBtn");
const sendBtn = document.getElementById("sendBtn");

// Enable notifications
enableBtn.addEventListener("click", () => {
    Notification.requestPermission().then(permission => {
        if (permission === "granted") {
            alert("Notifications Enabled!");
        }
    });
});

// Send notification
sendBtn.addEventListener("click", () => {
    if (Notification.permission === "granted") {
        new Notification("Hey there!", {
            body: "👋 This is your notification!",
            icon: "https://cdn-icons-png.flaticon.com/512/1827/1827311.png"
        });
    } else {
        alert("Please enable notifications first.");
    }
});