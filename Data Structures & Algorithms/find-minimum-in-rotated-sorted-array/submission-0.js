class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        let l=0;
        let r= nums.length-1;
        while(r-l>1){
            let piv = l + Math.floor((r-l)/2);
            if(nums[piv]<nums[r]){
                r=piv;
            }
            if(nums[piv]>nums[r]){
                l=piv
            }
        }
        return Math.min(nums[r],nums[l]);
    }
}
