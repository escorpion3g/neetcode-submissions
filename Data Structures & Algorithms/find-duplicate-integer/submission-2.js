class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums) {
        let slow=nums[0];
        let fast=nums[nums[0]];
        while(fast!=slow){
            slow=nums[slow];
            fast=nums[nums[fast]];
        }
        let slow2 = 0;
        while(slow2 != slow){
            slow2 = nums[slow2];
            slow= nums[slow];
        }
        return slow2;
    }
}
