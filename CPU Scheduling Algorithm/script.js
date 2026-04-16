import { fcfs } from "./algorithms/fcfs.js";
import { sjf } from "./algorithms/sjf.js";
import { srtf } from "./algorithms/srtf.js";
import { rr } from "./algorithms/rr.js";
import { priority } from "./algorithms/priority.js";
import { drawGantt } from "./utils/gantt.js";
import { calculateAvg } from "./utils/calculations.js";

let processes = [];

window.addProcess = function() {
    let p = {
        pid: pid.value,
        at: +at.value,
        bt: +bt.value,
        priority: +priority.value
    };

    processes.push(p);

    ptable.innerHTML += `
    <tr><td>${p.pid}</td><td>${p.at}</td><td>${p.bt}</td><td>${p.priority}</td></tr>`;
};

window.reset = function() {
    location.reload();
};

window.run = function(type) {
    let result;

    switch(type) {
        case 'fcfs': result = fcfs(processes); break;
        case 'sjf': result = sjf(processes); break;
        case 'srtf': result = srtf(processes); break;
        case 'rr': result = rr(processes, +quantum.value); break;
        case 'priority': result = priority(processes); break;
    }

    drawGantt(result.timeline);
    let avg = calculateAvg(result.metrics);

    document.getElementById("result").innerHTML =
        `Avg WT: ${avg.wt.toFixed(2)} | Avg TAT: ${avg.tat.toFixed(2)}`;
};