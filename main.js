import { AIRPORTS, WAYPOINTS } from './data/airports.js';
import { getDistance, getBearing } from './core/geodesic.js';
import { calculateFuel } from './core/fuel.js';
import { renderMap } from './ui/map.js';

window.runDispatch = function(){

    const dep = document.getElementById('dep').value.toUpperCase();
    const arr = document.getElementById('arr').value.toUpperCase();
    const wind = parseFloat(document.getElementById('wind').value) || 0;

    const depData = AIRPORTS[dep];
    const arrData = AIRPORTS[arr];

    if(!depData || !arrData){
        alert('INVALID AIRPORT');
        return;
    }

    const distance = getDistance(
        depData.lat,
        depData.lon,
        arrData.lat,
        arrData.lon
    );

    const bearing = getBearing(
        depData.lat,
        depData.lon,
        arrData.lat,
        arrData.lon
    );

    const fuel = calculateFuel(distance, wind);

    const zfw = 36500;
    const tow = zfw + fuel.block;
    const lw = tow - fuel.trip;

    document.getElementById('zfw').innerText = `${zfw} KG`;
    document.getElementById('tow').innerText = `${tow} KG`;
    document.getElementById('lw').innerText = `${lw} KG`;
    document.getElementById('fuel').innerText = `${fuel.block} KG`;
    document.getElementById('dist').innerText = `${Math.round(distance)} NM`;

    renderMap(depData, arrData, bearing);
}

runDispatch();
