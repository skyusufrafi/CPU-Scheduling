export function fcfs(processes) {
    let time = 0;
    let timeline = [];
    let metrics = [];

    let arr = [...processes].sort((a,b)=>a.at-b.at);

    arr.forEach(p => {
        if (time < p.at) time = p.at;

        let start = time;
        time += p.bt;

        timeline.push({pid:p.pid, start, end:time});

        let tat = time - p.at;
        let wt = tat - p.bt;

        metrics.push({pid:p.pid, wt, tat});
    });

    return {timeline, metrics};
}