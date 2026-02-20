/* Write a program that takes a positive integer from user & display the following in your browser */

// let a1 = Number(prompt(`Enter integer number Positive`));
// console.log(Math.round(a1));
// console.log(Math.floor(a1));
// console.log(a1.toFixed(2));

// // same as uper but in nagative

// let a2 = Number(prompt(`enter integer number nagative`))
// console.log(Math.round(a2));
// console.log(Math.floor(a2));
// console.log(Math.ceil(a2));
// console.log(a2.toFixed(2));

// // write a program that display the absolute value of a number

// let a3 = Number(prompt(`Enter num`))
// console.log(Math.abs(a3));

// // 4 write a program that simulates a dice

// let a4 = Math.random() * 6
// console.log(`random dice is ${Math.floor(a4) +1}`);

// // write a program that simulates a coin toss

// let a5 = Math.floor((Math.random() *10 ))+1

// if(a5 <= 5){
//     console.log(`Heads`);

// }else{
//     console.log(`Tails`);

// }

// // write a program that shows a random number

// let a6 = Math.floor(Math.random()*100) +1

// console.log(`random number between 1 and 100: ${a6}`);

// // write a program that asks the user about his weight

// let a7 = parseFloat(prompt(`Enter your weight in kilograms`))
// console.log(`the weight of user is ${a7}kilograms`);

// // write a program that stores a random secrt number from 1 to 10

// let a8 = Math.floor(Math.random()*10)+1

// let user_a8 = Number(prompt(`Enter a number between 1 to 10 `))

// if(a8 ==  user_a8){
//     alert(`congratulation`)
// }else{
//     alert(`sorry tha number was ${a8}`)
// }

// // chapter 2 q 1 Write a program that displays current daye and time in your browser

// let ab1 = new Date()
// console.log(ab1);

// // 2 write a program that alert the current month in words

// let ab2 = new Date()
// let current_month2 = ab2.getMonth()

// switch (current_month2) {
//     case 0:
//         alert(`Current month: January`)
//         break;
//     case 1:
//         alert(`Current month: February`)
//         break;
//     case 2:
//         alert(`Current month: March`)
//         break;
//     case 3:
//         alert(`Current month: April`)
//         break;
//     case 4:
//         alert(`Current month: May`)
//         break;
//     case 5:
//         alert(`Current month: June`)
//         break;
//     case 6:
//         alert(`Current month: July`)
//         break;
//     case 7:
//         alert(`Current month: August`)
//         break;
//     case 8:
//         alert(`Current month: September`)
//         break;
//     case 9:
//         alert(`Current month: October`)
//         break;
//     case 10:
//         alert(`Current month: November`)
//         break;
//     case 11:
//         alert(`Current month: December`)
//         break;

//     default:
//         alert(`Something is wrong in code`)
//         break;
// }

// // 3 write a program that alerts the first 3 letter of the current day

// let ab3 = new Date()
// let current_day3 = ab3.getDay()
// console.log(current_day3);

// switch (current_day3) {
//     case 0:
//         alert(`It is Sun Today`)
//         break;
//     case 1:
//         alert(`It is Mon Today`)
//         break;
//     case 2:
//         alert(`It is Tue Today`)
//         break;
//     case 3:
//         alert(`It is Wed Today`)
//         break;
//     case 4:
//         alert(`It is thu Today`)
//         break;
//     case 5:
//         alert(`It is Fri Today`)
//         break;
//     case 6:
//         alert(`It is Sat Today`)
//         break;

//     default:
//         alert(`Something is wrong in code`)
//         break;
// }

// // Write a program that displays a message "Its Fun day" if its Saturday or Sunday today.

// let ab4 = new Date()
// let current_day4 = ab4.getDay()
// console.log(current_day4);

// switch (current_day4) {
//     case 0:
//         alert(`It Fun day`)
//         break;
//     case 1:
//         alert(`It is Mon Today`)
//         break;
//     case 2:
//         alert(`It is Tue Today`)
//         break;
//     case 3:
//         alert(`It is Wed Today`)
//         break;
//     case 4:
//         alert(`It is thu Today`)
//         break;
//     case 5:
//         alert(`It is Fri Today`)
//         break;
//     case 6:
//         alert(`It Fun day`)
//         break;

//     default:
//         alert(`Something is wrong in code`)
//         break;
// }

// // 5 Question

// let ab5 = new Date()
// let month5 = ab5.getDate()
// // console.log(month5);

// if(month5 <= 15){
//     console.log(`First fifteen days of the month`);
// }else{
//     console.log(`Last days of the month`);

// }

// // 6 question

// let ab6 = new Date()
// console.log(`Current Date: ${ab6}`);
// console.log(`Elapsed milliseconds since January 1 , 1970: ${Date.now()}`);
// console.log(`Elapsed minuts since January 1 , 1970: ${Math.round(Date.now()/1000 / 60)}`);

// // 7 Write a program that tests whether it's before noon and alert "Its AM" else "its PM"

// let ab7 = new Date()
// let hours7 = ab7.getHours()
// if(hours7 <= 11){
//     alert(`It's AM`)
// }else{
//     alert(`It's PM`)
// }

// // 8 Question

// let ab8 = new Date('12, 31,2020')
// console.log(`Later date: ${ab8}`);

// // 9 Question

// let ab9 = new Date('June 18,2015')
// let date_9 = new Date()
// let difrent_days9 = Math.floor((date_9 - ab9) / 1000 /60/60/44);
// console.log(`${difrent_days9} day have passed since 1st Ramadan, 2015`);

// // 10 Question

// let ab10 = new Date('jan 01 , 2015')
// let date10 = new Date('Dec 05 2015')
// console.log(date10 - ab10 /100 , 'seconda had passed since beginning of 2015');

// // 11 Question

// let ab11 = new Date()

// console.log(`current date: ${ab11}`);
// ab11.setHours(ab11.getHours()-1)
// console.log(`1 hour ago , it was ${ab11}`);

// //12 Question

// let ab12 = new Date()
// console.log(`current date: ${ab12}`);

// ab12.setFullYear(ab12.getFullYear()-100)
// alert(`100 years back, it was ${ab12}`);

// // 13 Question

// let ab13 =  Number(prompt(`Enter your birth year to get the year`))
// let date13 = new Date()
// date13.setFullYear(date13.getFullYear()-ab13)

// alert(`you are ${date13.getFullYear()} years old`)

// // chapter 3 Question 1

// function currentdate(){
//     console.log(new Date());

// }
// currentdate()

// // Question 2

// function greeting(fName, lName){
//  console.log(`welcome back ${fName + ' '+lName}`);

// }
// greeting('Muhammad', 'Owais')

// // Question 3

// let abc1 = Number(prompt(`Enter first number for addition`))
// let abc2 = Number(prompt(`Enter second number for addition`))

// function addition(num1 , num2){
//     console.log(num1 + num2);

// }
// addition(abc1 , abc2)

// // Question 4

// let abc3 = Number(prompt(`Enter num 1`))
// let abc4 =  Number(prompt(`Enter num 2`))
// let abc5 = prompt(`Enter oprater`)

// function calculater(abc3,abc4){
//     switch (abc5) {
//         case "+":
//             console.log(abc3 + abc4);
//             break;
//         case "*":
//             console.log(abc3 * abc4);
//             break;
//         case "-":
//             console.log(abc3 - abc4);
//             break;
//         case "/":
//             console.log(abc3 / abc4);
//             break;

//         default:
//             break;
//     }
// }
// calculater(abc3, abc4)

// // Question 5

// function square(num){
//     console.log(num * num);

// }
// square(5)

// // 6 Question

// function factorial (num){
//     for(let i = num-1; i >=1; i--){
//         num =num*i
//     }
//     console.log(num);

// }
// factorial(4)

// // 7 Question

// let abc6 = Number(prompt(`Enter starting num of counting`))
// let abc7 = Number(prompt(`Enter ending num of counting`))

// function counting(num1,num2){
//     for(let i = abc6; i <= abc7; i++){
//         console.log(i);

//     }
// }
// counting(abc6, abc7)

// // Question 8

// function calculateHypotenuse(base,perpendicular){
//     function square(num){
//         return num * num
//     }
//     let base_Square = square(base)
//     let parpendicular_Square = square(perpendicular)

//     let sum = base_Square + parpendicular_Square

//     return Math.sqrt(sum)
// }
// console.log(calculateHypotenuse(3,4));

// // 9 Question

// let abc8 = 4
// let abc9 = 5

// function getArea(width ,  height){

//     return width * height
// }
// console.log(getArea(abc8, abc9));

// // 10 Question

// let user_Word = `owais`

// function palindrome(word){
//     let check = word.split('')
//     let reve = check.reverse().join('')
//     if(reve == word){
//         console.log(`the word is plindrome`);

//     }else{
//         console.log(`no it's not palindrome`);
//     }
// }
// palindrome(user_Word)

// // 11 Question
// let abc10 = "my name is owais";
// function titleCase(sentance) {
//   let divide = sentance.split(" ");

//   for (let i = 0; i < divide.length; i++) {
//     divide[i] = divide[i][0].toUpperCase() + divide[i].slice(1);
//   }

//   return divide.join(" ");
// }
// console.log(titleCase(abc10));

// // 12 Question
// let abc11 = `my name is owais, and i am a developer`

// function longest_Word(sentance){
//     let devide = abc11.split(' ')
//     let longest=''
//     for(let i = 0 ; i < devide.length; i++){
//        if(devide[i].length > longest.length){
//         longest=devide[i];
//        }
//     }
//     return longest  ;
// }
// console.log(longest_Word(abc11));


// // 13 Question


// function letter_Count(word , letter){
//     let count = 0
//     for( let i = 0; i < word.length ; i++){
//         if(word[i]==letter){
//             count++
//         }
//     }
//     console.log(count);
    
// }
// letter_Count('my name is owais and its me', 'm')

// // another way
//  function letter_there(word,letter){
//     let count=0
//     for (let char of word) {
//         if(char === letter){
//             count++
//         }
        
//     }
//     return count
//  }
//  console.log(letter_there('my name is owais and its great','a'));


// // 14 Question
// let radius = 5.7
// function calcCircumference(radius){
//     let solution1 =(2 * Math.PI)* radius
//     return Number(solution1.toFixed(1))
// }


// function CalcArea(radius){
//    let solution2 = (radius*radius)*Math.PI
//     return Number(solution2.toFixed(1))
// }

// console.log(calcCircumference(radius));
// console.log(CalcArea(radius));


//