class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    calculateWater(i,iHeigth,j,jHeigth){
        let base = Math.max(i,j)-Math.min(i,j);
        let minimum = Math.min(iHeigth,jHeigth);
        return minimum*base;
    }
    maxArea(heights) {
        
        let maxWater = 0;
        let r = heights.length-1;
        let l=0;
        while(l<r){
            let currentWater = this.calculateWater(l,heights[l],r,heights[r]);
            if(maxWater < currentWater){
                maxWater = currentWater;
            }
            if(heights[l]<heights[r]){
                l++;
            }else{
                r--;
            }
        }
        return maxWater;
    }
}
