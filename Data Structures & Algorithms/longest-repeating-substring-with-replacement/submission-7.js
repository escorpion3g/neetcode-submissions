class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    isInMap(map, char){
        return map.has(char);
    }
    updateMap(map, char){
        let value = map.get(char);
        value++;
        map.set(char, value);
    }
    insertInMap(map, char){
        map.set(char,1);
    }
    reduceInMap(map, char){
        if (this.isInMap(map,char)){
            let value = map.get(char);
            value--;
            map.set(char,value);
        }
    }
    getMostRepeatedInMap(map){
        let max = 0;
        let keyMax = "";
        for(let [key, elem] of map){
            if(elem>max){
                max = elem;
                keyMax= key;
            }
        }
        return [keyMax,max];
    }
    isWindowValid(windowSize,mrcounter,k){
        if(windowSize-mrcounter<=k){
            return true;
        }
        return false;
    }

    characterReplacement(s, k) {
        let l=0;
        let mapa = new Map();
        let res=0;
        for(let r = 0; r<s.length; r++){
            let currentChar = s[r];
            if(this.isInMap(mapa,currentChar)){
                this.updateMap(mapa,currentChar);
            }else{
                this.insertInMap(mapa,currentChar)
            }
            //buscar elemento más repetido
            let [mostRepeated,mostRepeatedCounter] = this.getMostRepeatedInMap(mapa);
            //comparar current con repeated
            let windowSize = r-l+1;
            if(!this.isWindowValid(windowSize,mostRepeatedCounter,k)){
                this.reduceInMap(mapa,s[l]);
                l++;
            }
            if((r+1-l)>res){
                res= r-l+1;
            }
        }
        return res;
    }
}
