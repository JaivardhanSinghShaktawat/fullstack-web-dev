/*
Implement a function `isPalindrome` which takes a string as argument and returns true/false 
as it's result.

Note: the input string is case-insensitive which means 'Nan' is a palindrome as 'N' and 
'n' are considered case-insensitive. 

Note: The string might contains punctuations or spaces so ignore them.
*/

function isLetter(str) {
  let charCode = str.charCodeAt();
  if (charCode >= 97 && charCode <= 122) {
    return true;
  }
  return false;
}

function isPalindrome(str) {
  let start = 0,
    end = str.length - 1;

  str = str
    .split("")
    .map((elem) => elem.toLowerCase())
    .join("");

  while (start < end) {
    if (!isLetter(str[start])) {
      start++;
    } else if (!isLetter(str[end])) {
      end--;
    } else {
      if (str[start] != str[end]) {
        return false;
      }
      start++;
      end--;
    }
  }
  return true;
}

if (isPalindrome("level")) {
  console.log("Palindrome");
} else {
  console.log("Not a palindrome");
}
