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
    sumNumbersFromLists(l1, l2){
        let carry = 0;
        let newList = new ListNode();
        let head = newList;
        while(l1 || l2){
            let num1=0;
            if(l1){
                num1 = l1.val;
                l1=l1.next;
            }
            let num2 = 0;
            if(l2){
                num2 = l2.val;
                l2=l2.next;
            }
            let currentNumber = num1+num2+carry;
            carry=0;
            if(currentNumber >9){
                carry = 1; 
                currentNumber = currentNumber-10;
            }
            console.log(currentNumber)
            let newNode = new ListNode();
            newNode.val = currentNumber;
            newList.next=newNode;
            newList=newList.next;
            
        }
        if(carry === 1){
            let newNode = new ListNode();
            newNode.val = 1;
            newList.next=newNode;
            newList=newList.next;
        }
        return head.next;
    }
    /**
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {
        let finalList = this.sumNumbersFromLists(l1,l2);
        this.printList(finalList)
        return finalList;
    }
}
