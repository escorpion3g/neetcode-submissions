class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    getHours(piles, bananasPerHour){
        console.log("__________")
        console.log("piles= ")
        console.log("bananasperhour="+bananasPerHour);
        let hours=0;
        for (const pile of piles) {
            hours += Math.ceil(pile / bananasPerHour);
        }  
        console.log("__________")
        return hours;
    }
    getMaxAndMinValue(arr){
        let min = arr[0];
        let max = 0;
        for(let i=0; i<arr.length;i++){
            if(arr[i]>max){
                max = arr[i];
            }
            if(arr[i]<min){
                min=arr[i];
            }
        }
        return [max,min];
    }
    minEatingSpeed(piles, h) {
        if(h<piles.length){
            return -1;
        }
        let [maxValue,minValue] = this.getMaxAndMinValue(piles);
        let minK = 0;
        minValue=1;
        while(minValue<maxValue){
            console.log("minValue="+minValue)
            console.log("maxValue="+maxValue)
            let middle = Math.floor((maxValue+minValue)/2);
            console.log("middle="+middle)
            let hours = this.getHours(piles, middle);
            console.log("hours = "+ hours)
            if(hours<=h){   
                if(minK < middle){
                    minK = middle;
                    console.log("???????????")
                    console.log("newk=" + minK)
                    console.log("???????????")
                }
                maxValue = middle;
            }else{
                minValue = middle+1;
            }
            console.log("newminValue="+minValue)
            console.log("newmaxValue="+maxValue)
        }
        return minValue;
    }
}
