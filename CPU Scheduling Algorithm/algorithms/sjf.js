export function sjf(processes) {
    let time = 0, done = [];
    let timeline = [], metrics = [];

    while(done.length < processes.length) {
        let ready = processes.filter(p => p.at <= time && !done.includes(p));

        if (!ready.length) { time++; continue; }

        let s = ready.reduce((a,b)=> a.bt < b.bt ? a : b);

        let start = time;
        time += s.bt;

        timeline.push({pid:s.pid,start,end:time});

        let tat = time - s.at;
        let wt = tat - s.bt;

        metrics.push({pid:s.pid, wt, tat});
        done.push(s);
    }

    return {timeline, metrics};
}