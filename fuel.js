export function calculateFuel(distance, wind){

    const climb = 500;
    const descent = 150;

    const cruiseBurn = 2200;

    const tas = 430;
    const gs = Math.max(250, tas - wind);

    const ete = distance / gs;

    const cruiseFuel = ete * cruiseBurn;

    const trip = Math.round(climb + cruiseFuel + descent);

    const contingency = Math.round(trip * 0.05);

    const alternate = 900;

    const finalReserve = 1200;

    const taxi = 120;

    const block =
        trip +
        contingency +
        alternate +
        finalReserve +
        taxi;

    return {
        trip,
        block
    };
}
