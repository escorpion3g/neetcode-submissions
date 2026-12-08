class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    executeOperation(left, right, operator){
	    switch(operator){
            case "+":
                return left + right;
            case "-":
                return left - right;
            case "*":
                return left * right;
            case "/":
                return Math.trunc(left/right);
        }
    }

    evalRPN(tokens) {
        let stack = [];
        for(let i =0; i<tokens.length; i++){
            if(!isNaN(tokens[i])){
                //Its a number
                stack.push(Number(tokens[i]));
            }else if(stack.length <2){
                return "Invalid expression";
            }else{
                let right = stack.pop();
                let left = stack.pop();
                let res = this.executeOperation(left, right, tokens[i]);
                stack.push(res);
            }
        }
        if(stack.length>1){
            return "Invalid expression";
        }
        return stack.pop();

    }
}
