class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */

    getIInMatrix(indexBS, numberOfColumns){
        return Math.floor(indexBS/numberOfColumns);
    }

    getJInMatrix(indexBS, numberOfColumns){
        return indexBS%numberOfColumns;
    }

    searchMatrix(matrix, target) {
        let numberOfColumns = matrix[0].length;
        let numberOfRows = matrix.length;
        let l = 0;
        let r = (numberOfRows  * numberOfColumns)-1;
        while(r>=l){
            let index = l + Math.floor((r-l)/2);
            let i= this.getIInMatrix(index, numberOfColumns);
            let j= this.getJInMatrix(index, numberOfColumns);
            let current = matrix[i][j];
            if(current === target){
                return true;
            }else if(current > target){
                r=index-1;
            }else{
                l=index+1;
            }
        }
        return false;
    }
}
