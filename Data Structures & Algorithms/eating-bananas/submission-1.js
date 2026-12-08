class Solution {
    getMaxValue(arr){
        let max = 0;
        for(let elem of arr){
            if(elem > max){
                max = elem;
            }
        }
        return max;
    }
    getNumberOfHours(numberOfBananasToEat, piles){
        let totalHours = 0;
        for(let bananas of piles){
            totalHours += Math.ceil(bananas/numberOfBananasToEat);
        }
        return totalHours;
    }
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let maxValue = this.getMaxValue(piles);
        let l = 0;
        let r = maxValue;
        let res=0;
        while(l<=r){
            let current = l + Math.ceil((r-l)/2);
            let numberOfHours = this.getNumberOfHours(current, piles);
            console.log("???????")
            console.log("current=" + current)
            console.log("number of hours ="+ numberOfHours)
            if(numberOfHours<=h){
                if(res===0 || res>current){
                    res = current;
                }
                r = current-1;
            }else{
                l = current +1;
            }
        }
        return res;
    }
}
