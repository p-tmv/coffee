//alert("Привет, мир");

/*
многострочный 
комментарий
*/

//вывод сообщения в консоль
console.log("Привет, мир v2!");

//переменные let, var
let x = 10;
let y = 20;
console.log(x,y);

//арифметика
console.log("Сложение: " + (x + y));
console.log("Вычитание: " + (x - y));
console.log("Умножение: " + (x * y));
console.log("Деление: " + (x / y));
console.log("Степень: " + (x ** y));
console.log("Остаток от деления: " + (x % y));

//условие if
//x = prompt("Введите х:");				//let  x = 50; ошибка! переменная уже существует
x = 5;

if (x>0) {
	console.log("Число х - положительное")
} else {
	if(x == 0){
		console.log("Число х = 0")
	} else {
		console.log("Число х - отрицательное")
	}
}

//и (and) - &&
//или (or) - ||
//не (not) - !

// циклы
// i++ | i+= | i = i + 1
for (let i = 0; i <= 10; i++){
	console.log(i);
}

let i = 0;
while(i <= 10){
	console.log(i);
	i++
}

//функции
function fun1(){
	console.log("Вы вызвали функцию!");
}

fun1()

// JQuery
// $("селектор").действие(параметры);
$(".menu").hide();
$(".menu").show();

$(".feedback .button").click(function(){
	//alert("Вы нажали на кнопку!");
	$(".feedback-h2").html("<b>Вы нажали на кнопку</b>");
	$(".feedback-h2").css({"background": "lightblue"});
})



