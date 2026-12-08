class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */

    getIInMatrix(indexBS, numberOfRows){
        return Math.floor(indexBS/numberOfRows);
    }

    getJInMatrix(indexBS, numberOfRows){
        console.log("indexBS="+indexBS)
        console.log("numberofrows= "+numberOfRows)
        return indexBS%numberOfRows;
    }

    searchMatrix(matrix, target) {
        let numberOfColumns = matrix[0].length;
        let numberOfRows = matrix.length;
        let l = 0;
        let r = (numberOfRows  * numberOfColumns)-1;
        while(r>=l){
            console.log("_______")
            console.log("l=" + l)
            console.log("r=" + r)
            let index = l + Math.floor((r-l)/2);
            let i= this.getIInMatrix(index, numberOfColumns);
            let j= this.getJInMatrix(index, numberOfColumns);
            console.log("i=" +i);
            console.log("j=" + j);
            console.log("index= " + index)
            let current = matrix[i][j];
            console.log(current)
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
