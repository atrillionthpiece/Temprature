const Celvalue = document.querySelector(".inputC");
const Fervalue = document.querySelector(".inputF");
const Kelvalue = document.querySelector(".inputK");

function converter(){
    // 1. Get the current value from the Celsius box and turn it into a number
    const celsiusNum = parseFloat(Celvalue.value);
    
    // 2. Prevent errors if the box is empty
    if (isNaN(celsiusNum)) {
        Fervalue.value = "";
        Kelvalue.value = "";
        return;
    }

    // 3. Fixed formulas using the correct variable name and numbers
    Fervalue.value = ((9/5 * celsiusNum) + 32).toFixed(2);
    Kelvalue.value = (celsiusNum + 273.15).toFixed(2); // Standard constant is 273.15
}

// 4. Fixed spelling and changed 'click' to 'input' so it runs while typing
Celvalue.addEventListener('input', converter);
