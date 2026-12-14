function generateTable() {

    // Number Variable
    let number = Number(document.getElementById("numberInput").value);

    // Empty Input Check
    if (document.getElementById("numberInput").value === "") {
        alert("Please enter a number");
        return;
    }

    // Result Container
    let result = document.getElementById("result");

    result.innerHTML = "";

    // Multiplication Table
    for (let i = 1; i <= 10; i++) {

        let multiplication = number * i;

        // Console Output
        console.log(number + " x " + i + " = " + multiplication);

        // Result UI
        result.innerHTML += 
            <div class="bg-white p-3 rounded-lg shadow-sm">
                <p class="font-semibold text-gray-700">
                    ${number} × ${i} = ${multiplication}
                </p>
            </div>
        ;
    }

}

// Nested For Loop
console.log("Multiplication Tables from 1 to 10");

for (let number = 1; number <= 10; number++) {

    console.log("Table of " + number);

    for (let i = 1; i <= 10; i++) {

        let result = number * i;

        console.log(number + " x " + i + " = " + result);

    }

}