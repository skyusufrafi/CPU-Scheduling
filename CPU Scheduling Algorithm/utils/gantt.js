export function drawGantt(timeline) {
    let html = "";
    timeline.forEach(t => {
        html += `<div class="block">${t.pid}<br>${t.start}-${t.end}</div>`;
    });
    document.getElementById("gantt").innerHTML = html;
}