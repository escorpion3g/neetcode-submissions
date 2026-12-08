class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    calculateFleets(arr){
        let stack = [];
        let res=[];
        for(let i = arr.length-1; i>=0; i--){
            if(stack.length == 0){
                res[i] = -1;
                stack.push(arr[i])
            }else{
                let head = stack.pop();
                if(arr[i]<=head){
                    res[i]=head;
                    stack.push(head);
                }else{
                    res[i]=-1;
                    stack.push(arr[i]);
                }
            }
        }
        return res;
    }

    countMinusOnes(arr){
        let counter = 0;
        for(let elem of arr){
            if(elem == -1)
                counter++
        }
        return counter;
    }

    carFleet(target, position, speed) {
        let steps = [];
        let posXspeed = [];
        for(let i =0; i<position.length; i++){
            posXspeed[i]= [position[i],speed[i]];
        }
        console.log(posXspeed)
        posXspeed = posXspeed.sort((a,b)=>a[0]-b[0])
        console.log(posXspeed)
        for(let i = 0; i<posXspeed.length ; i++){
            let currentValue = (target-posXspeed[i][0])/posXspeed[i][1];
            steps[i]=currentValue;
        }
        console.log(steps)
        //use a monotonic stack to see which cars catches another one
        let res = this.calculateFleets(steps);
        console.log(res)
        return this.countMinusOnes(res);
    }
}
