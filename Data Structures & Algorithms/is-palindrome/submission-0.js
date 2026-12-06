class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */

    parseString(str){
        let allowed = 'abcdefghijklmnopqrstuvwxyz0123456789';
        str = str.toLowerCase();
        let response="";
        for(let char of str){
            if(allowed.includes(char)){
                response += char;
            }
        }
        return response;
    }

    isPalindrome(s) {
        //clean the string
        s = this.parseString(s);
        //check if is palindrome
        let r = s.length-1;
        for(let l = 0; l<r; l++){
            if(s[l]!==s[r]){
                return false;
            }
            r--;
        }
        return true;
    }
}
