/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {boolean}
     */
    hasCycle(head) {
        if(head === null || head.next === null){
            return false;
        }
        let piv1 = head;
        let piv2 = head.next;
        while(piv1 && piv2){
            if(piv1.val === piv2.val){
                return true;
            }
            piv1=piv1.next;
            if(piv2.next){
                piv2=piv2.next.next;
            }else{
                return false;
            }
        }
        return false;
    }
}
