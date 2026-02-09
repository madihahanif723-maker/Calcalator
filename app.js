function writeOnly(num) {
  document.getElementById("input").value += num;
}

function calculate() {
  var word = document.getElementById("input").value;
  console.log(word);
  var operator;
  var num1 = "";
  for (var i = 0; i < word.length; i++) {
    if (
      word[i] === "x" ||
      word[i] === "+" ||
      word[i] === "-" ||
      word[i] === "/" ||
      word[i] === "%"
    ) {
      operator = word[i];
    }
  }
  var indx = word.indexOf(operator);
  var num3 = word.slice(0, indx);
  var num4 = word.slice(indx + 1);
  var num1 = Number(num3);
  var num2 = Number(num4);
  document.getElementById("input").value = "";
  var result ;
  if (operator === "+") {
   result = num1 + num2;
  } else if (operator === "-") {
   result = num1 - num2;
  } else if (operator === "/") {
    result= num1 / num2;
  } else if (operator === "%") {
    result= num1 % num2;
  } else if (operator === "x") {
    result= num1 * num2;
  } else {
    result= "error";
  }
   document.getElementById("input").value = result;
}
function clearInput() {
  document.getElementById("input").value = "";
}
