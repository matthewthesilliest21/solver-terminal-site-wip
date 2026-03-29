function login() {
    const username = document.getElementById("username").value;
    const message = document.getElementById("message");
    const progress = document.getElementById("progress");

    let width = 0;

    const loading = setInterval(() => {
        width += 10;
        progress.style.width = width + "%";

        if (width >= 100) {
            clearInterval(loading);

            document.querySelector(".terminal").style.display = "none";
            document.getElementById("dashboard").style.display = "block";

            showWelcome(username);
        }
    }, 100);
}

// WELCOME TEXT
function showWelcome(username) {
    addTerminalLine("JCSenjon In Spaaaaace™ (3045)");
    addTerminalLine("------------------------------");
    addTerminalLine("LOGGED IN AS: " + username);
    addTerminalLine("");
    addTerminalLine("Type 'help' to begin.");
}

// TERMINAL INPUT
function handleCommand(e) {
    if (e.key === "Enter") {
        const input = document.getElementById("commandInput");
        const cmd = input.value.trim().toLowerCase();

        addTerminalLine("> " + cmd);
        processCommand(cmd);

        input.value = "";
    }
}

// OUTPUT
function addTerminalLine(text) {
    const output = document.getElementById("terminal-output");
    const div = document.createElement("div");

    div.textContent = text;
    output.appendChild(div);

    output.scrollTop = output.scrollHeight;
}

// COMMANDS
function processCommand(cmd) {

    if (cmd === "help") {
        addTerminalLine("Commands: help, dir, open [file], logs, clear");
    }

    else if (cmd === "dir") {
        addTerminalLine("FILES:");
        addTerminalLine("incident_log.txt");
        addTerminalLine("corruption_report.txt");
        addTerminalLine("solver_core.sys");
    }

    else if (cmd.startsWith("open ")) {
        const file = cmd.replace("open ", "");
        openFile(file);
        saveLog("OPEN FILE: " + file);
    }

    else if (cmd === "logs") {
        showLogs();
    }

    else if (cmd === "clear") {
        document.getElementById("terminal-output").innerHTML = "";
    }

    else {
        addTerminalLine("Command not recognized.");
    }
}

// FILE SYSTEM
function openFile(name) {
    const viewer = document.getElementById("file-viewer");
    const title = document.getElementById("file-title");
    const body = document.getElementById("file-body");

    viewer.style.display = "block";

    if (name === "log1") {
        title.textContent = "incident_log.txt";
        body.innerHTML = `
        > Day 12<br>
        > Nori has shown to be highly responsive whenever the Solver is undergoing any procedure.<br>
        > As of now, we have contained another Zombie Drone and befriended it.<br>
        > Ref: A-17
        `;
    }

    else if (name === "log2") {
        title.textContent = "corruption_report.txt";
        body.innerHTML = `
        > System instability increasing<br>
        > Visual artifacts reported<br>
        > Ref: B-04
        `;
    }

    else if (name === "solver_core") {
        title.textContent = "solver_core.sys";
        body.innerHTML = `
        > AUTHORIZATION ACCEPTED<br>
        > CORE ACCESS GRANTED<br><br>
        > STATUS: PASSIVE, CONTAINED
        `;
    }

    else {
        title.textContent = "ERROR";
        body.innerHTML = "> File not found.";
    }
}

function closeFile() {
    document.getElementById("file-viewer").style.display = "none";
}

function saveLog(entry) {
    let logs = JSON.parse(localStorage.getItem("systemLogs")) || [];

    logs.push({
        time: new Date().toLocaleString(),
        text: entry
    });

    localStorage.setItem("systemLogs", JSON.stringify(logs));
}

function showLogs() {
    let logs = JSON.parse(localStorage.getItem("systemLogs")) || [];

    if (logs.length === 0) {
        addTerminalLine("No logs found.");
        return;
    }

    logs.forEach(log => {
        addTerminalLine("[" + log.time + "] " + log.text);
    });
}