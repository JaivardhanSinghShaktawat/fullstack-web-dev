/*
Implement a class `Calculator` having below methods:

- initialize a result variable in the constructor and keep updating it after every 
arithmetic operation.

- add: takes a number and adds it to the result.
- subtract: takes a number and subtracts it from the result.
- multiply: takes a number and multiply it to the result.
- divide: takes a number and divide it to the result.
- clear: makes the `result` variable to 0
- getResult: returns the value of `result` variable
- calculate: takes a string expression which can take multi-arithmetic operations and
give it's result.

Example input: `10 + 2 * ( 6 - ( 4 + 1 ) / 2 ) + 7`

Points to Note:

1. the input can have multiple continuous spaces, you're supposed to avoid them and 
parse the expression correctly. 

2. the input can have invalid non-numerical characters like `5 + abc`, you 're supposed to
throw error for such inputs.

Once you've implemented the logic, test your code by running it.
*/

class Calculator {
  constructor() {
    this.result = 0;
  }

  // add: takes a number and adds it to the result.
  add(a) {
    this.result += a;
  }

  // subtract: takes a number and subtracts it from the result.
  subtract(a) {
    this.result -= a;
  }

  // - multiply: takes a number and multiply it to the result.
  multiply(a) {
    this.result *= a;
  }

  // - divide: takes a number and divide it to the result.
  divide(a) {
    if (a === 0) {
      throw new Error("Please correct value of a");
    }
    this.result /= a;
  }

  // - clear: makes the `result` variable to 0
  clear(a) {
    this.result = 0;
  }

  // - getResult: returns the value of `result` variable
  getResult() {
    return this.result;
  }

  // - calculate: takes a string expression which can take multi-arithmetic operations and give it's result.

  // function to check, if the character is an operator or not.
  isOperator(str) {
    if ("+-*/()".includes(str[0]) === true) {
      return true;
    }
  }

  // function to check, the character is number or not.
  isNumber(str) {
    let charCode = str[0].charCodeAt();
    if (charCode >= 48 && charCode <= 57) {
      return true;
    }
    return false;
  }

  // function to do basic arithmetic operations.
  evaluateResult(val1, val2, operator) {
    let result;
    if (operator === "*") {
      result = val1 * val2;
    } else if (operator === "/") {
      result = val1 / val2;
    } else if (operator === "+") {
      result = val1 + val2;
    } else if (operator === "-") {
      result = val1 - val2;
    } else {
      throw new Error("Invalid expression");
    }

    return result;
  }

  // function to evaluate the expression values.
  solveExpression(str, stackNumber, stackOperator, operators) {
    let val1, val2;
    let operator;
    while (
      stackOperator.length &&
      operators.includes(stackOperator[stackOperator.length - 1])
    ) {
      operator = stackOperator.pop();
      val2 = +stackNumber.pop();
      val1 = +stackNumber.pop();

      let result = this.evaluateResult(val1, val2, operator);

      stackNumber.push(result);
    }
    stackOperator.push(str[0]);
  }

  // function to parse the expression.
  calculate(str) {
    let stackNumber = [];
    let stackOperator = [];

    for (let i = 0; i < str.length; i++) {
      if (str[i] === " ") {
        continue;
      } else if (!this.isOperator(str[i]) && isNaN(str[i])) {
        throw new Error("Plese enter valid expression");
      } else if (this.isNumber(str[i])) {
        // stackNumber.push(+str[i]);
        let newNum = "";
        while (i < str.length && (this.isNumber(str[i]) || str[i] === ".")) {
          newNum = newNum.concat(str[i]);
          i++;
        }
        i--;
        stackNumber.push(+newNum);
      } else if (this.isOperator(str[i])) {
        if (stackOperator.length === 0) {
          stackOperator.push(str[i]);
        } else if (stackNumber[stackNumber.length - 1] === "(") {
          stackOperator.push(str[i]);
        } else if ("*/".includes(str[i])) {
          let prevOperator =
            stackOperator.length && stackOperator[stackOperator.length - 1];

          if ("+-".includes(prevOperator)) {
            stackOperator.push(str[i]);
          } else {
            // solve stack.
            this.solveExpression(str[i], stackNumber, stackOperator, "*/");
          }
        } else if ("+-".includes(str[i])) {
          // solve the stack.
          this.solveExpression(str[i], stackNumber, stackOperator, "+-/*");
        } else if (str[i] === ")") {
          let val1, val2, operator;

          while (
            stackOperator.length &&
            stackOperator[stackOperator.length - 1] !== "("
          ) {
            operator = stackOperator.pop();
            val2 = +stackNumber.pop();
            val1 = +stackNumber.pop();

            let result = this.evaluateResult(val1, val2, operator);
            stackNumber.push(result);
          }
          if (stackOperator[stackOperator.length - 1] === "(") {
            stackOperator.pop();
          } else {
            throw new Error("Invalid Expression");
          }
        } else {
          stackOperator.push("(");
        }
      }
    }
    while (stackNumber.length && stackOperator.length) {
      let val1, val2, operator;
      val2 = +stackNumber.pop();
      val1 = +stackNumber.pop();
      operator = stackOperator.pop();

      let result = this.evaluateResult(val1, val2, operator);
      stackNumber.push(result);
    }

    if (stackNumber.length === 1 && stackOperator.length === 0) {
      return stackNumber.at(0);
    } else {
      throw new Error("Plese enter valid expression");
    }
  }
}

let calc = new Calculator();

let result = calc.calculate("2 + 3 * 4");
result = calc.calculate("(   15 + 3) /   6   ");
result = calc.calculate("10 - (4 + 2)");
result = calc.calculate("(2 + 3) * (6 - (4 + 1) / 2) + 7");
console.log(result);

calc.add(-5);
calc.multiply(-3);
calc.multiply(0);
console.log(calc.getResult());
calc.clear();

calc.add(10);
calc.divide(3);
console.log(calc.getResult());
calc.divide(2);
console.log(calc.getResult());
