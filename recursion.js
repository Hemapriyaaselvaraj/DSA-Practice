//palindrome
// function palindrome(str, l = 0, r = str.length - 1) {
//   if (l >= r) return `${str} is palinrome`;
//   else if (str[l] != str[r]) {
//     return `${str} is not palinrome`;
//   } else {
//     return palindrome(str, l + 1, r - 1);
//   }
// }
// console.log(palindrome("1221"));

//fibanocci
// function fibo(num){
//     if(num<=1)return n;
//     return fibo(num-1)+fibo(num-2);
// }
// console.log(fibo(10))

//factorial
// function factorial(num){
//     if(num<=1) return 1;
//     return num*factorial(num-1);
// }
// console.log(factorial(5))

//sum of n numbers
// function sum(num){
//     if(num<=1)return 1;
//     return num+sum(num-1)
// }
// console.log(sum(10))

//array sum
// function sum(arr,i=0){
//     if(i>=arr.length)return 0;
//     return arr[i]+sum(arr,i+1)
// }
// console.log(sum([1,2,3,4,5]))

//array even sum
// function evenSum(arr,i=0){
//     if(i>=arr.length) return 0;
//     if(arr[i]%2 === 0){
//         return arr[i]+evenSum(arr,i+1)
//     }else{
//         return evenSum(arr,i+1)
//     }
// }
// console.log(evenSum([1,2,3,4,5,6,]))

//reverse string
// function reverseName(str){
//     if(str == "") return str;
//     return str.slice(-1)+reverseName(str.slice(0,-1))
// }
// console.log(reverseName("hema"))

//print n numbers
// function print(n){
//     if(n < 1) return 1;
//     console.log(n)
//     return  print(n-1)
// }
// print(10)

//Reverse of a Number
// function reverse(num,rev=0){
//     if(num === 0)return rev;
//     let last = num%10;
//     return reverse(Math.floor(num/10),rev*10+last)
// }
// console.log(reverse(123))

//count digits
// function countDig(num){
//     if(num===0)return 0;
//     return 1+countDig(Math.floor(num/10))
// }
// console.log(countDig(23568))



