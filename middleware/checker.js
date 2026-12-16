/**
 * Performs operation based on string operand.
 * Returns null for an unknown operand or division by zero.
 * @param {int} firstNum
 * @param {int} secondNum 
 * @param {string} operand 
 */
const checker = (firstNum, secondNum, operand) => {
    const OPERANDS = ['+', '-', '*', '/'];
    if(OPERANDS.indexOf(operand) == -1)
        return null;

    switch (operand) {
        case OPERANDS[0]:
            return Math.floor(firstNum + secondNum);
        case OPERANDS[1]:
            return Math.floor(firstNum - secondNum);
        case OPERANDS[2]:   
            return Math.floor(firstNum * secondNum);
        case OPERANDS[3]:
            // Division problems are generated with whole-number answers, so
            // return the exact quotient. Dividing by zero has no answer.
            if(secondNum === 0)
                return null;
            return firstNum / secondNum;
    }
}

module.exports = checker;