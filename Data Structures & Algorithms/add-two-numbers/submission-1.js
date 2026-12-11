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
    printList(list){
        let l = [];
        while(list){
            l.push(list.val);
            list = list.next;
        }
        console.log(l.join("->"));
    }
    getNumberFromList(list){
        let stack = [];
        while(list){
            stack.push(list.val);
            list = list.next;
        }
        let number = "";
        while(stack.length !== 0){
            let digit = stack.pop();
            number += digit;
        }
        return BigInt(number);
    }
    buildListWithNumber(number){
        let dummy = new ListNode();
        let head = dummy;
        number = number.toString();
        for(let i=number.length-1; i>=0; i--){
            let node = new ListNode();
            node.val = BigInt(number[i]);
            dummy.next=node;
            dummy=dummy.next;
        }
        return head.next;
    }
    /**
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {
        let number1 = this.getNumberFromList(l1);
        console.log(number1)
        let number2 = this.getNumberFromList(l2);
        console.log(number1)
        let sum = number1 + number2;
        console.log(sum)
        let finalList = this.buildListWithNumber(sum);
        this.printList(finalList)
        return finalList;
    }
}
