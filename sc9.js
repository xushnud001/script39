let temperatures = [22,25,28,30,27,24,26];

function analyzeTemperature(){

    let sum = 0;

    for(let i=0;i<temperatures.length;i++){

        console.log("Kun:",i+1);
        console.log("Harorat:",temperatures[i]);

        sum += temperatures[i];

    }

    let avg = sum / temperatures.length;

    console.log("O'rtacha harorat:",avg);

}

analyzeTemperature();