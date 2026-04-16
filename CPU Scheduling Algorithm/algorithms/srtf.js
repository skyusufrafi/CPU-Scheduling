export function srtf(processes) {
    let time = 0;
    let timeline = [];
    let rem = {};

    processes.forEach(p => rem[p.pid] = p.bt);

    while (Object.values(rem).some(v => v > 0)) {
        let ready = processes.filter(p => p.at <= time && rem[p.pid] > 0);

        if (!ready.length) { time++; continue; }

        let s = ready.reduce((a,b)=> rem[a.pid] < rem[b.pid] ? a : b);

        timeline.push({pid:s.pid,start:time,end:time+1});
        rem[s.pid]--;
        time++;
    }

    return {timeline, metrics:[]};
}