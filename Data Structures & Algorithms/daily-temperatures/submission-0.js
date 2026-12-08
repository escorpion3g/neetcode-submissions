class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        let stack = [];
        let result = [];
        for(let i=temperatures.length-1;i>=0;i--){
            let current = temperatures[i];
            let flag = true;
            while(flag){
                if(stack.length ==0 ){
                    stack.push([current,i]);
                    result[i] = 0;
                    flag= false;
                }else{
                    let head = stack.pop();
                    if(current<head[0]){
                        stack.push(head);
                        stack.push([current,i]);
                        result[i]=head[1]-i;
                        flag=false;
                    }
                }
            }
        }
        return result;
    }
}
