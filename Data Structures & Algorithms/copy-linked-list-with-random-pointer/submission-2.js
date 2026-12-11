// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    printList(list){
        while(list){
            console.log(list);
            console.log("->")
            list= list.next;
        }
    }

    copyList(list){
        let map = new Map();
        let dummy = new Node();
        let head = dummy;
        while(list){
            let newNode = new Node();
            newNode.val = list.val;
            map.set(list,newNode);
            dummy.next = newNode;
            dummy=dummy.next;
            list=list.next; 
        }
        return [head.next, map];
    }
    insertRandoms(headCopy, head, map){
        let dummy = headCopy;
        while(head){
            let current = map.get(head.random);
            headCopy.random = current;
            head= head.next;
            headCopy = headCopy.next
        }
        return dummy;
    }
    copyRandomList(head) {
        let [copyOfList,map] = this.copyList(head);
        let copyWithRandoms = this.insertRandoms(copyOfList, head, map);
        return copyWithRandoms;
    }
}
