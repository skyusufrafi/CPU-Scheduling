export function calculateAvg(metrics) {
    let wt = 0, tat = 0;

    metrics.forEach(m => {
        wt += m.wt;
        tat += m.tat;
    });

    return {
        wt: wt / metrics.length,
        tat: tat / metrics.length
    };
}