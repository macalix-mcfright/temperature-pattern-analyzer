document.getElementById("temperatureForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const temperatures = getTemperatures();

    const average = computeAverage(temperatures);
    const highest = findHighest(temperatures);
    const lowest = findLowest(temperatures);
    const range = computeRange(highest, lowest);
    const pattern = determinePattern(temperatures);
    const daysAboveAverage = countDaysAboveAverage(temperatures, average);

    displayTemperatureReport(
        temperatures,
        average,
        highest,
        lowest,
        range,
        pattern,
        daysAboveAverage
    );
});

function getTemperatures() {
    const temperatures = [];

    for (let i = 1; i <= 7; i++) {
        const value = parseFloat(document.getElementById("day" + i).value);
        temperatures.push(value);
    }

    return temperatures;
}

function computeAverage(temperatures) {
    let sum = 0;

    for (let i = 0; i < temperatures.length; i++) {
        sum += temperatures[i];
    }

    return sum / temperatures.length;
}

function findHighest(temperatures) {
    let highest = temperatures[0];

    for (let i = 1; i < temperatures.length; i++) {
        if (temperatures[i] > highest) {
            highest = temperatures[i];
        }
    }

    return highest;
}

function findLowest(temperatures) {
    let lowest = temperatures[0];

    for (let i = 1; i < temperatures.length; i++) {
        if (temperatures[i] < lowest) {
            lowest = temperatures[i];
        }
    }

    return lowest;
}

function computeRange(highest, lowest) {
    return highest - lowest;
}

function determinePattern(temperatures) {
    let increasing = true;
    let decreasing = true;

    for (let i = 1; i < temperatures.length; i++) {
        if (temperatures[i] < temperatures[i - 1]) {
            increasing = false;
        }

        if (temperatures[i] > temperatures[i - 1]) {
            decreasing = false;
        }
    }

    if (increasing) {
        return "Increasing";
    } else if (decreasing) {
        return "Decreasing";
    } else {
        return "Fluctuating";
    }
}

function countDaysAboveAverage(temperatures, average) {
    let count = 0;

    for (let i = 0; i < temperatures.length; i++) {
        if (temperatures[i] > average) {
            count++;
        }
    }

    return count;
}

function displayTemperatureReport(
    temperatures,
    average,
    highest,
    lowest,
    range,
    pattern,
    daysAboveAverage
) {
    document.getElementById("readings").textContent =
        temperatures.map(temp => temp.toFixed(2) + " °C").join(", ");

    document.getElementById("average").textContent = average.toFixed(2);
    document.getElementById("highest").textContent = highest.toFixed(2);
    document.getElementById("lowest").textContent = lowest.toFixed(2);
    document.getElementById("range").textContent = range.toFixed(2);
    document.getElementById("pattern").textContent = pattern;
    document.getElementById("daysAboveAverage").textContent = daysAboveAverage;

    document.getElementById("result").classList.remove("hidden");
}

function resetAnalyzer() {
    document.getElementById("temperatureForm").reset();
    document.getElementById("result").classList.add("hidden");
}