class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let res=-1;
        let l =0;
        let r= nums.length-1;
        let flag = true;
        while(flag){
            if(r<l){
                return -1;
            }
            let index = l + Math.floor((r-l)/2);
            if(nums[index] == target){
                flag = false;
                return index;
            }else if(nums[index]<target){
                l=index+1;
            }else{
                r=index-1;
            }
        }
    }

}
