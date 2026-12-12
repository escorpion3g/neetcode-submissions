class NodeList{
    constructor(val, prev, next, key){
        this.val = val;
        this.prev = prev;
        this.next = next;
        this.key = key;
    }
}

class LRUCache {
    /**
     * @param {number} capacity
     */
    printList(head){
        let arr = [];
        while(head){
            arr.push(head.val);
            head=head.next;
        }
        console.log( arr.join("->"));
    }
    constructor(capacity) {
        this.map = new Map();
        this.head = new NodeList();
        this.tail = new NodeList();
        this.head.val = "H";
        this.tail.val = "T"
        this.head.next = this.tail;
        this.tail.prev = this.head; 
        this.capacity = capacity;
    }

    updateList(key){
        let current = this.map.get(key);
        //vincular los de alrededor
        let left = current.prev;
        let right = current.next;
        left.next = right;
        right.prev = left;
        //meter al most recent used
        let lefth = this.head;
        let righth = this.head.next;
        lefth.next = current;
        righth.prev = current;
        current.prev = lefth;
        current.next= righth;
    }
    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        let current = this.map.get(key);
        if(current === undefined){
            return -1;
        }
        this.updateList(key);
        return current.val;
    }
    insertInCache(key, value){
        //if full, remove the least recently used key
        let mapMaxCapacity = this.capacity;
        let mapCurrentCapacity = this.map.size;
        
        if(mapCurrentCapacity === mapMaxCapacity){
            //remove least recent used element
            
            let prevTail = this.tail.prev;
            let keyToDelete = prevTail.key;
            this.tail.prev = prevTail.prev;
            prevTail.prev.next = this.tail;
            this.map.delete(keyToDelete);
        }
        let newNode = new NodeList();
        newNode.key = key;
        newNode.val = value;
        let headNext = this.head.next;
        headNext.prev = newNode;
        newNode.next = headNext;
        this.head.next = newNode;
        newNode.prev = this.head;
        this.map.set(key, newNode);
        
    }
    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        //update the value if exists
        let current = this.map.get(key);
        //if not exists add the key-value
        if(current === undefined){
            this.insertInCache(key, value);
        }else{
            current.val = value;
            this.map.set(key,current);
            this.updateList(key);
        }
       
    }
}
