class Solution {
    print(m){
        console.log(m);
    }
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let mapa = new Map();
        let i= 0;
        let substringSize = 0;
        let maxSubSize = 0;
        for(let j =0; j<s.length;j++){
            if(!mapa.has(s[j])){
                mapa.set(s[j],1);
                substringSize++;
            }else{
                mapa.delete(s[i]);
                i++;
                j--;
                if(substringSize > maxSubSize){
                    maxSubSize = substringSize;
                }
                substringSize--;
            }
        }
        if(substringSize > maxSubSize){
            maxSubSize = substringSize;
        }
        return maxSubSize;
    }
}
