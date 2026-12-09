class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    buildMonotonicRightStack(arr){
        let stack = [];
        let result = [];
        let maxIndex = arr.length + 1; 
        for(let i = arr.length-1; i>=0; i--){
            let flag = true;
            while(flag){
                if(stack.length === 0){
                    result[i]=maxIndex;
                    stack.push([arr[i],i+1]);
                    flag= false;
                }else{
                    let current = stack.pop();
                    if(current[0] < arr[i]){
                        stack.push(current);
                        result[i] = current[1];
                        stack.push([arr[i],i+1]);
                        flag = false;
                    }
                }
            }
        }
        return result;
    }
    buildMonotonicLeftStack(arr){
        let stack = [];
        let result = [];
        let minIndex = 0;
        for(let i = 0; i<arr.length; i++){
            let flag = true;
            while(flag){
                if(stack.length ===0){
                    stack.push([arr[i],i+1]);
                    result[i] = minIndex;
                    flag = false;
                }else{
                    let current = stack.pop();
                    if(current[0]< arr[i]){
                        result[i] = current[1];
                        stack.push(current);
                        stack.push([arr[i],i+1]);
                        flag = false;
                    }
                }
            }
        }
        return result;
    }
    getRectanglesToRight(heights, rightStack){
        //formula => heights[i] * (rightStack[i]-i)
        let result = [];
        for(let i =0; i<heights.length; i++){
            result[i] = heights[i] * (rightStack[i]-(i+1));
        }
        return result;
    }
    getRectanglesToLeft(heights, leftStack){
        //formula=> heights[i] *(i+1)-leftStack[i]
        let result = [];
        for(let i =0; i<heights.length; i++){
            result[i] = heights[i] * ((i+1)-leftStack[i]);
        }
        return result;
    }
    sumArrays(arr1, arr2, operation){
        let result = [];
        for(let i=0; i<arr1.length; i++){
            if(operation == "+"){
                result[i]=arr1[i]+arr2[i];
            }else{
                result[i]=arr1[i]-arr2[i];
            }
        }
        return result;
    }
    getMaxFromArray(arr){
        let max =0;
        for(let elem of arr){
            if (elem > max)
                max = elem;
        }
        return max
    }
    largestRectangleArea(heights) {
        //2 monotonic stacks (One for right elemns and one for left elems)
        let toRightStack = this.buildMonotonicRightStack(heights);
        console.log(toRightStack)
        let toLeftStack = this.buildMonotonicLeftStack(heights);
        console.log(toLeftStack)
        //Calculate the rectangles per number to right and left
        let rectanglesToRight = this.getRectanglesToRight(heights, toRightStack);
        let rectanglesToLeft = this.getRectanglesToLeft(heights, toLeftStack);
        console.log(rectanglesToRight);
        console.log(rectanglesToLeft);
        //Sum all teh rectangles per index
        let sumRectangles = this.sumArrays(rectanglesToRight,rectanglesToLeft, "+");
        //Sustract the repeated squares
        let totalSquares = this.sumArrays(sumRectangles, heights, "-");
        //get maximum quantity of squares
        let response = this.getMaxFromArray(totalSquares);
        return response;
    }
}
