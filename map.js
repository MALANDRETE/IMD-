export function renderMap(dep, arr, bearing){

    const canvas = document.getElementById('map');
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#000';
    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.strokeStyle = '#1F1F1F';

    for(let i=0;i<canvas.width;i+=50){
        ctx.beginPath();
        ctx.moveTo(i,0);
        ctx.lineTo(i,canvas.height);
        ctx.stroke();
    }

    for(let i=0;i<canvas.height;i+=50){
        ctx.beginPath();
        ctx.moveTo(0,i);
        ctx.lineTo(canvas.width,i);
        ctx.stroke();
    }

    const startX = 150;
    const startY = 150;

    const endX = 700;
    const endY = 120;

    ctx.strokeStyle = '#39FF14';
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(startX,startY);
    ctx.lineTo(endX,endY);
    ctx.stroke();

    ctx.fillStyle = '#39FF14';

    ctx.beginPath();
    ctx.arc(startX,startY,6,0,Math.PI*2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(endX,endY,6,0,Math.PI*2);
    ctx.fill();

    ctx.fillStyle = '#FFF';
    ctx.font = '12px monospace';

    ctx.fillText(dep.name, startX + 10, startY);
    ctx.fillText(arr.name, endX + 10, endY);

    ctx.fillStyle = '#FFBF00';
    ctx.fillText(`TRK ${Math.round(bearing)}°`, 400, 60);
}
