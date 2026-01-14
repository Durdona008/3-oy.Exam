// 1-masala
// function rearrange(arr) {
//   let sorted = [...arr].sort((a, b) => a - b);
//   let result = [];

//   let left = 0;
//   let right = sorted.length - 1;

//   while (left <= right) {
//     if (left !== right) {
//       result.push(sorted[right]); 
//       result.push(sorted[left]);  
//     } else {
//       result.push(sorted[left]);
//     }
//     left++;
//     right--;
//   }

//   return result;
// }

// let arr = [3, 1, 4, 1, 5, 9, 2];
// console.log(rearrange(arr)); 


// 2-masala
// function findUniqueWords(str) {
//     let words=str.split(" ")
//     return [...new Set(words)]
// }
// const str ="apple banana apple orange banana orange grape"
// console.log(findUniqueWords (str));


// 4-masala
// function  multiString (str,num) {
// return str.repeat(num)

// }
// console.log(multiString("salom" , 3));


// 5-masala
// function findCommonElements(arr1, arr2) {
// let arr1 = [1, 2, 3, 4, 5];
// let arr2 = [4, 5, 6, 7, 8];
//   return arr1.filter(item => arr2.includes(item));
// }


// console.log(findCommonElements(arr1, arr2));


// 3-masala
// function findLongestWord(words) {
//   let longest = "";
//   for (let word of words) {
//     if (word.length > longest.length) {
//       longest = word;
//     }
//   }

//   return longest;
// }
// let words = ["apple", "banana", "grapefruit", "kiwi"];
// console.log(findLongestWord(words))
//

 