class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(str) {
        let relations = new Map();
        relations.set("(",")");
        relations.set("{","}");
        relations.set("[","]");
        let openChars="({[";
        let stack =[];
        for(let character of str){
            if(openChars.includes(character)){
                stack.push(character);
            }else{
                let possibleMatch = stack.pop();
                let relation = relations.get(possibleMatch);
                if (relation !== character){
                    return false;
                }
            }
        }
        if(stack.length>0){
            return false;
        }
        return true;

    }
}
