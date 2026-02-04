let count = 0;

console.log(count)

document.getElementById("disp").innerHTML = count;

document.getElementById("btn").addEventListener("click", () => {
    count = count + 1;
    document.getElementById("disp").innerHTML = count;
});