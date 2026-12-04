class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let minBuyStockPrice = prices[0];
        let maxProfitValue = 0;
        for(let i = 0; i<prices.length; i++){
            if(prices[i]<=minBuyStockPrice){
                for(let j = i; j< prices.length; j++){
                    if(prices[j]>prices[i]){
                        let currentProfit = prices[j]-prices[i];
                        if(currentProfit > maxProfitValue){
                            maxProfitValue = currentProfit;
                        }
                    }
                }
            }
        }
        return maxProfitValue;
    }
}
