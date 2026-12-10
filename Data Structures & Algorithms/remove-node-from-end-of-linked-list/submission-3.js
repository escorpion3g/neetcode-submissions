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
     * @param {number} n
     * @return {ListNode}
     */
    printList(list){
        let str = "";
        while(list){
            str += list.val + "->";
            list = list.next;
        }
        console.log(str);
    }
    reverseList(head){
        let prev = null;
        let current = head;
        while(current){
            let aux = current.next;
            current.next = prev;
            prev = current;
            current = aux;
        }
        return prev;
    }
    removeNthElemInList(list, n){
        if(n===1){
            return list.next;
        }
        let head = list;
        let prev;
        for(let i = 1; i< n; i++){
            prev=list;
            if(list.next){
                list=list.next;
            }else{
                return head;
            }
        }
        let next = list.next;
        prev.next = next;
        return head;
    }
    firstremoveNthFromEnd(head, n) {
        let reversedList = this.reverseList(head);
        console.log("reversed list")
        this.printList(reversedList);
        let reducedList = this.removeNthElemInList(reversedList,n);
        console.log("reducedList")
        this.printList(reducedList);
        let finalList = this.reverseList(reducedList);
        console.log("finalList")
        this.printList(finalList);
        return finalList;
    }

    removeNthFromEnd(head, n) {
        let dummy = new ListNode();
        dummy.next = head
        let slow= dummy;
        let fast = dummy;
        if(!head.next){
            return head.next;
        }
        for(let i=0; i<=n; i++){
            fast = fast.next;
        }
        while(fast){
            slow = slow.next;
            fast = fast.next;
        }
        slow.next= slow.next.next;
        return dummy.next;
    }
}
