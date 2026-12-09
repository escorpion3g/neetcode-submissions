class Solution {
    /** inició 10:10 am
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let l=0;
        let r=nums.length-1;
        while(r-l>1){
            let piv = l + Math.floor((r-l)/2);
            if(target === nums[piv]){
                return piv;
            }
            if(nums[piv]>nums[r]){
                if(target<=nums[r]){
                    l=piv;
                }else if(target >nums[r]){
                    if(target > nums[piv]){
                        l=piv;
                    }else if(target <nums[piv]){
                        r=piv;
                    }
                }
            }else if (nums[piv]<nums[r]){
                if(target>nums[r]){
                    r=piv;
                }else if(target>nums[piv]){
                    l=piv;
                }else if(target<nums[piv]){
                    r=piv;
                }
            }
        }
        console.log(l)
        console.log(r)
        if(nums[r]===target){
            return r;
        }else if(nums[l]===target){
            return l;
        }
        return -1;
    }
}
