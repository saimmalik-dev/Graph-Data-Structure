// This is Dis-connected and  Undirected- Graph 

class DisConnectedGraph {
    constructor() {
        this.graph = new Map()
    }
    addVertex(vertex) {
        if (this.graph.has(vertex)) {
            return
        }
        this.graph.set(vertex, [])
    }
    addEdge(v1, v2) {
        if (!this.graph.has(v1) ||
            !this.graph.has(v2)) {
            console.log('uninitalized');

            return
        }
        let listV1 = this.graph.get(v1)
        let listV2 = this.graph.get(v2)
        listV1.push(v2)
        listV2.push(v1)

    }
    print() {
        console.log("Graph", this.graph);
    }

    bfs(start) {
        if (!this.graph.has(start)) {
            return -1
        }
        // let startNode = this.graph.get(start)
        let queue = [start]
        let front = 0;
        let res = []
        const visited = new Set()
        while (front < queue.length) {
            let node = queue[front]
            front = front + 1
            if (visited.has(node)) continue
            res.push(node)
            visited.add(node)

            console.log("node ", node);


            let neighbors = this.graph.get(node)
            console.log("neighbors ", neighbors);
            if (neighbors) {
                for (let i = 0; i < neighbors.length; i++) {

                    queue.push(neighbors[i])
                }
            }
        }
        console.log("BGS:", res);
        return res

    }

    isConnected() {
        if (this.graph.size == 0) return false

        let start = this.graph.keys().next().value // get the value dynamically

        console.log("start traverse:", start);

        let result = this.bfs(start)
        console.log("BFAS RESULT", result);

        if (result.length == this.graph.size) {
            return true;
        }
        return false
    }

    countConnectedComponents() {
        if (this.graph.size == 0) return 0
        // for it, i have to use a set of visited veritces, compare it with graph size. if mismatch then start the loop which travrese bfs in itself. after it increment count by 1.

        const visited = new Set()
        let count = 0
        let start; // values will assigned in loop

        function bfsInternal(start, visited, graph) {
            let queue = [start]
            let front = 0;
            let res = []

            while (front < queue.length) {
                let node = queue[front]
                front = front + 1
                if (visited.has(node)) continue
                visited.add(node)
                res.push(node)


                let neighbors = graph.get(node)
                // console.log("neighbors ", neighbors);
                if (neighbors) {
                    for (let i = 0; i < neighbors.length; i++) {
                        queue.push(neighbors[i])
                    }
                }
            }
            // console.log("BGS:", res);
            return res
        }




        for (const [key, value] of this.graph) {
            if (!visited.has(key)) {
                count = count + 1
                start = key
                bfsInternal(start, visited, this.graph)
            }
        }



        // console.log("visited.size != this.graph.size", visited.size, this.graph.size);





        console.log("Count", count);


        return count
    }

    getConnectedComponents() {
        if (this.graph.size === 0) return [];


        // helper function which travrese graph
        function bfsInternal(start, visited, graph) {
            let queue = [start]
            let front = 0;
            let res = []

            while (front < queue.length) {
                let node = queue[front]
                front = front + 1
                if (visited.has(node)) continue

                res.push(node)


                let neighbors = graph.get(node)
                // console.log("neighbors ", neighbors);
                if (neighbors) {
                    for (let i = 0; i < neighbors.length; i++) {
                        visited.add(neighbors[i]);
                        queue.push(neighbors[i])
                    }
                }
            }
            // console.log("BGS:", res);
            return res
        }



        const visited = new Set()
        let start; // values will assigned in loop
        let result = []

        for (const [key, value] of this.graph) {
            if (!visited.has(key)) {

                start = key
                let bfs = bfsInternal(start, visited, this.graph)
                result.push(bfs)
            }
        }

        console.log("result", result);

        return result
    }
}

const graph = new DisConnectedGraph()
graph.addVertex(1)
graph.addVertex(2)
graph.addVertex(3)
graph.addVertex(4)
graph.addVertex(5)
graph.addEdge(1, 2)
graph.addEdge(1, 3)
graph.addEdge(3, 4)
graph.addEdge(2, 5)
graph.print()
// graph.bfs(1)

// Now make it disconnected
graph.addVertex(6)
graph.addVertex(7)
graph.addEdge(6, 7)
graph.print()
// console.log("is connected graph", graph.isConnected());
console.log("connceted componnet in graphs", graph.countConnectedComponents());
console.log("acutal connceted componnets in graph", graph.getConnectedComponents());
