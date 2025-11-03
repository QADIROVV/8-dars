// 1-masala
// function isPalindrome(str) {
//   return str === str.split('').reverse().join('');
// }
// console.log(isPalindrome("level"));
// console.log(isPalindrome("apple")); 

// 2-masala
// function toBinary(num) {
//   return num.toString(2);
// }
// console.log(toBinary(10)); 

// 3-masala
// function swapElements(arr, i, j) {
//   [arr[i], arr[j]] = [arr[j], arr[i]];
//   return arr;
// }
// console.log(swapElements([1, 22, 13, 4], 1, 2)); 

// 4-masala
// function letterFrequency(str) {
//   const result = {};
//   for (let char of str) {
//     result[char] = (result[char] || 0) + 1;
//   }
//   return result;
// }
// console.log(letterFrequency("Shahriyor Qadirov"));

// 5-masala
// function isAnagram(a, b) {
//   return a.split('').sort().join('') === b.split('').sort().join('');
// }
// console.log(isAnagram("listen", "silent")); 
// console.log(isAnagram("hello", "world"));

// 6-masala
// function longestUniqueSubstring(str) {
//   let set = new Set(), left = 0, max = 0;
//   for (let right = 0; right < str.length; right++) {
//     while (set.has(str[right])) set.delete(str[left++]);
//     set.add(str[right]);
//     max = Math.max(max, set.size);
//   }
//   return max;
// }
// console.log(longestUniqueSubstring('abcabcbb'));
// console.log(longestUniqueSubstring('bbbbb')); 

// 7-masala
// function maxSubArraySum(arr) {
//   let current = arr[0], max = arr[0];
//   for (let i = 1; i < arr.length; i++) {
//     current = Math.max(arr[i], current + arr[i]);
//     max = Math.max(max, current);
//   }
//   return max;
// }
// console.log(maxSubArraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4])); 

// 8-masala
// function findTwoSum(arr, target) {
//   const seen = new Set();
//   for (let num of arr) {
//     if (seen.has(target - num)) return [target - num, num];
//     seen.add(num);
//   }
//   return [];
// }
// console.log(findTwoSum([2, 7, 11, 15], 9)); 

// 9-masala
// function longestConsecutive(nums) {
//   const set = new Set(nums);
//   let max = 0;
//   for (let num of set) {
//     if (!set.has(num - 1)) {
//       let len = 1;
//       while (set.has(num + len)) len++;
//       max = Math.max(max, len);
//     }
//   }
//   return max;
// }
// console.log(longestConsecutive([1, 4, 200, 2, 3])); 

// 10-masala
// function sumPositivesAndNegatives(arr) {
//   let positiveSum = 0, negativeSum = 0;
//   for (let num of arr) {
//     if (num > 0) positiveSum += num;
//     else negativeSum += num;
//   }
//   return { positiveSum, negativeSum };
// }
// console.log(sumPositivesAndNegatives([1, -2, 3, -4, 5]));

