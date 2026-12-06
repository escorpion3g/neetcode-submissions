class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let r = numbers.length-1;
        let l = 0;
        while(true){
            let currentSum = numbers[l]+numbers[r];
            if(currentSum==target){
                return [l+1,r+1];
            }
            if(currentSum>target){
                r--;
            }else{
                l++;
            }
        }
    }
}
