class TimeMap {
    constructor() {
        this.keyStore = new Map();
    }

    /** empezó 12:09
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key, value, timestamp) {
        let currentMap = this.keyStore.get(key);
        if(currentMap === undefined){
            let map = new Map();
            map.set(timestamp, value);
            this.keyStore.set(key,map);
        }else{
            currentMap.set(timestamp,value);
            this.keyStore.set(currentMap);
        }
    }

    getValueOfMaxTimestamp(map, timestamp){
        console.log(map)
        console.log(timestamp)
        let mapKeys = [...map.keys()];
        console.log(mapKeys)
        let l = 0
        let r = mapKeys.length-1;
        if(mapKeys.length==0){
            return "";
        }
        if(timestamp<mapKeys[0]){
            return "";
        }
        while(r-l>1){
            let piv = l + Math.floor((r-l)/2);
            if(timestamp===mapKeys[piv]){
                return map.get(mapKeys[piv]);
            }
            if(timestamp>mapKeys[piv]){
                l=piv;
            }else if(timestamp<mapKeys[piv]){
                r=piv;
            }
        }
        let finalIndex = Math.max(mapKeys[l],mapKeys[r]);
        if(finalIndex>timestamp){
            finalIndex = Math.min(mapKeys[l],mapKeys[r])
            if(finalIndex>timestamp){
                return "";
            }
        }
        return map.get(finalIndex);
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key, timestamp) {
        if(!this.keyStore.has(key)){
            return "";
        }
        let current = this.keyStore.get(key);
        if(current.has(timestamp)){
            return current.get(timestamp);
        }
        let res = this.getValueOfMaxTimestamp(current,timestamp);
        return res;
    }
}
