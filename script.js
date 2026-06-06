const refreshButton =
    document.getElementById("refreshBtn");

function getHealthStatus(value) {

    if (value <= 50) {
        return "Healthy";
    }

    if (value <= 80) {
        return "Warning";
    }

    return "Critical";
}

function updateMetrics() {

    let cpuUsage =
        Math.floor(Math.random() * 100);

    let ramUsage =
        Math.floor(Math.random() * 100);

    let diskUsage =
        Math.floor(Math.random() * 100);

    document.getElementById("cpu")
        .innerText = cpuUsage + "%";

    document.getElementById("ram")
        .innerText = ramUsage + "%";

    document.getElementById("disk")
        .innerText = diskUsage + "%";

    document.getElementById("cpuStatus")
        .innerText = getHealthStatus(cpuUsage);

    document.getElementById("ramStatus")
        .innerText = getHealthStatus(ramUsage);

    document.getElementById("diskStatus")
        .innerText = getHealthStatus(diskUsage);
}

refreshButton.addEventListener(
    "click",
    updateMetrics
);

updateMetrics();
