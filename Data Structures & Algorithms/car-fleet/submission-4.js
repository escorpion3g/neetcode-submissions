class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    createTuples(positions, speeds){
        let res = [];
        for(let i = 0; i<positions.length;i++){
            let position = positions[i];
            let speed = speeds[i];
            res.push([position,speed]);
        }
        return res;
    }
    getStepsToTarget(orderedTuples, target){
        let stepsArr = [];
        for(let i = 0; i< orderedTuples.length; i++){
            let steps = (target - orderedTuples[i][0])/orderedTuples[i][1];
            stepsArr.push(steps);
        }
        return stepsArr;
    }
    monotonicStack(arr){
        let stack = [];
        let res = [];
        for(let i = arr.length-1; i>=0; i--){
            let flag = true;
            while(flag){
                if(stack.length ===0){
                    res[i] = -1;
                    stack.push(arr[i]);
                    flag=false;
                }else{
                    let head = stack.pop();
                    if(arr[i]<=head){
                        res[i]=head;
                        stack.push(head);
                        stack.push(arr[i]);
                        flag = false;
                    }
                }
            }
        }
        return res;
    }

    carFleet(target, position, speed) {
        //hacer las tuplas de los coches con su speed
        let tuples = this.createTuples(position, speed);
        //ordernar las tuplas por la posicion inicial de los coches

        console.log("tuples");
        console.log(tuples);
        let orderedTuples = tuples.sort((a,b)=>a[0]-b[0]);
        console.log("orderedTuples");
        console.log(orderedTuples);
        //calcular cuantas horas necesitan para llegar al target
        let stepsToTarget = this.getStepsToTarget(orderedTuples, target);
        console.log(stepsToTarget);
        //usar un monolitic stack para calcular cual va a reducir su velocidad por encontrarse a otro vehículo
        let fleets = this.monotonicStack(stepsToTarget);
        //contar cuantos n[umeros != -1 hay en el arr resultante
        console.log(fleets)
        let counter = 0;
        for(let i =0; i<fleets.length; i++){
            if(fleets[i]===-1){
                counter++;
            }
        }
        return counter;
    }
}
