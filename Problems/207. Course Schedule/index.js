/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
var canFinish = function (numCourses, prerequisites) {
    let graph = edgeListToAdjList(numCourses, prerequisites);
    // console.log("garph:", graph);

    let visited = new Set();
    let recPath = new Set();
    function dfs(node, visited, recPath, graph) {
        if (visited.has(node)) return false;
        visited.add(node);
        recPath.add(node)
        // res.push(node)
        let neighbors = graph.get(node);
        for (let i = 0; i < neighbors.length; i++) {
            if (!visited.has(neighbors[i])) {
                // dfs(neighbors[i], visited, graph)
                if (!dfs(neighbors[i], visited, recPath, graph)) {
                    // Go investigate this neighbor. If that recursive investigation says the graph is invalid, I also need to return false.

                    return false;
                }


            } else if (recPath.has(neighbors[i])) return false;
        }
        recPath.delete(node)
        return true;
    }

    // console.log("DFS:", res);
    // return dfs(0, visited, recPath, graph)

    for (let i = 0; i < numCourses; i++) {
        if (!visited.has(i)) {
            // visited.add(i)
            if (!dfs(i, visited, recPath, graph)) {
                return false
            }
        }
    }
    return true;

};

function edgeListToAdjList(numCourses, edgeList) {
    let graph = new Map();

    // Create every vertex first
    for (let i = 0; i < numCourses; i++) {
        graph.set(i, []);
    }

    // Add edges
    for (let [v1, v2] of edgeList) {
        graph.get(v1).push(v2);
    }

    return graph;
}
