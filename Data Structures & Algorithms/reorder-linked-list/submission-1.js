/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 * empezo 12:28
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {void}
     */
    printList(list){
        let str = "";
        while(list){
            str += list.val + "->";
            list= list.next;
        }
        console.log(str);
    }
    divideList(head){
        let slow=head;
        let fast=head.next;
        let left = head;
        while(fast && fast.next){
            if(fast.next){
                fast= fast.next.next;
            }else{
                continue;
            }
            slow = slow.next;
            left.next=slow;
            left=left.next;
        }
        //construir right
        let right= left.next;
        left.next = null;
        return [head,right];
    }
    reverseList(head){
        let current = head;
        let prev = null;
        while(current){
           let aux = current.next;
           current.next = prev;
           prev = current;
           current = aux;
        }
        return prev;
    }
    mergeLists(list1,list2){
        this.printList(list1)
        this.printList(list2)
        let res;
        let resHead;
        while(list1){            
            if(res){
                res.next = list1;
                res = res.next;
            }else{
                res = list1;
                resHead = res;
            }
            list1=list1.next;
            if(list2){
                res.next = list2;
                list2 = list2.next;
                res=res.next;
            }
        }
        return resHead;
    }
    reorderList(head) {
        let [firstHalf, secondHalf] = this.divideList(head);
        let reversedSecondHalf = this.reverseList(secondHalf);
        this.printList(this.mergeLists(firstHalf,reversedSecondHalf));
    }
}
