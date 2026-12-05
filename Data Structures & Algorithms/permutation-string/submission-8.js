class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */

    removeByIndex(str, index){
        return str.slice(0,index) + str.slice(index+1)
    }
    checkInclusion(s1, s2) {
        let i = 0;
        let characters = s1;
        for(let j = 0; j<s2.length; j++){
            
            let exists = s1.includes(s2[j]);
            if(exists){
                let index = characters.indexOf(s2[j]);
                if(index !== -1){
                    characters = this.removeByIndex(characters,index);
                    if(characters.length == 0){
                        return true;
                    }
                }else{
                    j=i;
                    i++;
                    characters = s1;
                }
                
            }else{
                j=i;
                i++;
                characters = s1;
            }
        }
        return false;
    }
}
