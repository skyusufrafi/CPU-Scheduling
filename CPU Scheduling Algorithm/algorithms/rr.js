export function rr(processes, q) {
    let queue = [...processes];
    let time = 0;
    let timeline = [];
    let rem = {};

    processes.forEach(p => rem[p.pid] = p.bt);

    while(queue.length) {
        let p = queue.shift();

        if (rem[p.pid] > q) {
            timeline.push({pid:p.pid,start:time,end:time+q});
            time += q;
            rem[p.pid] -= q;
            queue.push(p);
        } else {
            timeline.push({pid:p.pid,start:time,end:time+rem[p.pid]});
            time += rem[p.pid];
            rem[p.pid] = 0;
        }
    }

    return {timeline, metrics:[]};
}