class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let triplets = [];
        let viewed = new Set();
        nums = nums.sort((a,b)=>a-b);
        for(let piv1 = 0; piv1 < nums.length; piv1++){
            if(nums[piv1] > 0) return triplets;
            let piv2 = nums.length-1;
            let piv3 = piv1+1;
            while(piv3<piv2){
                let sum = nums[piv1]+nums[piv2]+nums[piv3];
                if(sum == 0){
                    let newTriplet = [nums[piv1], nums[piv3], nums[piv2]];
                    let newTripletStr = newTriplet.join(",");
                    if(!viewed.has(newTripletStr)){
                        viewed.add(newTripletStr);
                        triplets.push(newTriplet);
                    }
                    piv3++;
                }else if(sum < 0){
                    piv3++;
                }else if(sum > 0){
                    piv2--;
                }
            }
        }
        return triplets;
    }
}
