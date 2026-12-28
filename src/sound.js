let ctx;

function tone(freq, length, volume) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + length);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + length);
}
export function playBol(bol) {
    if (!ctx) ctx = new AudioContext();
    if (bol === "Tin") tone(400, 0.15, 0.3);
    if (bol === "Ta") tone(450, 0.15, 0.3);
    if (bol === "Dha") tone(200, 0.15, 0.3);
    if (bol === "Dhin") tone(250, 0.15, 0.3);
}