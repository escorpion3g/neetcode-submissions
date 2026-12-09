class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let map = new Map();
        for(let elem of nums){
            map.set(elem, 1);
        }
        console.log( map);
        let maxCounter = 0;
        for(let [number,val] of map){
            if(map.has(number-1)){
                continue;
            }
            let currentCounter = 0;
            while(map.has(number)){
                currentCounter++;
                number++;
            }
            maxCounter = Math.max(currentCounter,maxCounter);
        }
        return maxCounter;
    }

}
