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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1, list2) {
        if(list1 === null){
            return list2;
        }
        if(list2 === null){
            return list1;
        }
        let res = list1;
        if(list2.val<list1.val){
            res=list2;
            list2=list2.next
        }else{
            list1=list1.next
        }
        let head= res;
        let current1 = list1;
        let current2 = list2;
        while(current1 && current2){
            if(current1.val <= current2.val){
                let aux = current1;
                current1 = current1.next;
                res.next = aux;
                res = res.next
            }else{
                let aux = current2;
                current2 = current2.next;
                res.next = aux;
                res = res.next
            }
        }
        if(current1 === null){
            if(current2 != null ){
                res.next = current2;
            }
        }
        if(current2 === null){
            if(current1 != null ){
                res.next = current1;
            }
        }
        return head;
    }
}
