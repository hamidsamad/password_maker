alert("Welcome to Password Generator");

var name = prompt("Enter Your Name:");

var small = "abcdefghijklmnopqrstuvwxyz";
var capital = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var number = "0123456789";
var symbol = "!@#$%";


var length = prompt("Enter the length of Password:");
if (length < 5 || length > 15 ) {
    alert("Invalid Length! Default Length set to 8");
    length = 8;
}

var all = small + capital + number + symbol;

var password = "";

for ( var i = 0; i < length; i++) {

    var random = Math.floor(Math.random() * all.length);

    var ch = all.charAt(random)

    password = password + ch;

}

alert("Hello Your Password is " + password);