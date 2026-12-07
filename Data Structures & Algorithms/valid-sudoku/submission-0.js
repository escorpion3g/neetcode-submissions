class Solution {
    

    isAnElementRepeatedInArray(arr){
        let map = new Map();
        for(let i=0; i<arr.length; i++){
            let current = arr[i];
            if(current!="." && map.has(current)){
                return true;
            }else{
                map.set(arr[i],1);
            }
        }
        return false;
    }

    

    buildSquareArray(board,minI,maxI,minJ,maxJ){
        let arr=[];
        for(let i = minI; i<=maxI; i++){
            for(let j =  minJ; j<= maxJ; j++){
                arr.push(board[i][j]);
            }
        }
        return arr;
    }

    isValidSudoku(board) {
        let squares = [[[0,2],[0,2]],
        [[3,5],[0,2]],
        [[6,8],[0,2]],
        [[0,2],[3,5]],
        [[3,5],[3,5]],
        [[6,8],[3,5]],
        [[0,2],[6,8]],
        [[3,5],[6,8]],
        [[6,8],[6,8]]];
        //Check all colums 
        for(let j=0; j<board[0].length; j++){
            let column = [];
            for(let i=0; i<board.length; i++){
                column.push(board[i][j]);
                //Check all rows 
                if(j==0){
                    if(this.isAnElementRepeatedInArray(board[i])){
                        return false;
                    }
                }
            }
            if(this.isAnElementRepeatedInArray(column)){
                return false;
            }
        }	
        //Check all squares
        for(let square of squares){
            let minI=square[0][0];
            let maxI=square[0][1];
            let minJ=square[1][0];
            let maxJ=square[1][1];
            let squareArray = this.buildSquareArray(board,minI,maxI,minJ,maxJ);
            if(this.isAnElementRepeatedInArray(squareArray)){
                return false;
            }
        }
        return true;
    }
}
