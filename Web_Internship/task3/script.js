function convert() {
  let temp = document.getElementById("temp").value;
  let unit = document.getElementById("unit").value;

  if (temp === "") {
    document.getElementById("result").innerText = "Enter value";
    return;
  }

  let result = unit === "c"
    ? (temp * 9/5) + 32 + " °F"
    : (temp - 32) * 5/9 + " °C";

  document.getElementById("result").innerText = result;
}
