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
     * @return {ListNode}
     */
    reverseList(head) {
        if(head === null || head.next === null){
	        return head;
        }
        let current = head.next;
        head.next = null;
        let prev = head;
        while(current){
	        let aux = current.next;
	        current.next = prev;
	        prev = current;
	        current = aux;
        }
        return prev;

    }
}
