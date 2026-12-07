class MinStack {
    constructor() {
        this.minStack = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        let min;
        if(this.minStack.length == 0){
            min = val;
        }else{
            let [elem, currentMin] = this.minStack.pop();
            this.minStack.push([elem,currentMin]);
            if(val<currentMin){
                min = val;
            }else{
                min = currentMin;
            }
        }
        this.minStack.push([val,min]);
    }

    /**
     * @return {void}
     */
    pop() {
        this.minStack.pop();
    }

    /**
     * @return {number}
     */
    top() {
        let current = this.minStack.pop();
        this.minStack.push(current);
        if(current != undefined){
            return current[0];
        }
        return undefined;
    }

    /**
     * @return {number}
     */
    getMin() {
        let current = this.minStack.pop();
        this.minStack.push(current);
        if(current != undefined){
            return current[1];
        }
        return undefined;
    }
}
