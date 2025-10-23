class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(obj) {
    this.items.push(obj);
  }

  dequeue() {
    return this.items.shift();
  }

  isEmpty() {
    return this.items.length === 0;
  }
}

const graph = (() => {
  const graph = [];

  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      graph.push([j, i]);
    }
  }

  return graph;
})();

const getEdges = ([a, b]) => {
  const edges = [];

  const rulesArray = [
    [-1, 2],
    [1, 2],
    [-2, 1],
    [2, 1],
    [-2, -1],
    [2, -1],
    [-1, -2],
    [1, -2],
  ];

  rulesArray.forEach((rule) => {
    const [x, y] = rule;
    const xCalc = a + x;
    const yCalc = b + y;

    if (xCalc >= 0 && xCalc <= 7 && yCalc >= 0 && yCalc <= 7) {
      edges.push([xCalc, yCalc]);
    }
  });

  return edges;
};

const adjLists = graph.map((vertex) => getEdges(vertex));

// knightMoves([2,0], [3, 3]);

// console.log("");
// console.log(adjLists);
// console.log(graph.map(vertex=> JSON.stringify(vertex)).indexOf("[3,3]"))

function coordinateToIndex([x, y]) {
  return graph
    .map((vertex) => JSON.stringify(vertex))
    .indexOf(JSON.stringify([x, y]));
}

function indexToCoordinate(index) {
  return graph.at(index);
}

function doBFS(graph, source) {
  const bfsInfo = [];

  for (let i = 0; i < graph.length; i++) {
    bfsInfo[i] = {
      distance: null,
      predecessor: null,
    };
  }

  // 	set the distance of source to 0 in bfsInfo
  // 	source is a coordinate. convert to corresponding index in bfsInfo;
  const sourceIndex = coordinateToIndex(source);

  // console.log("source index:", sourceIndex);

  bfsInfo[sourceIndex].distance = 0;

  // 	create a new queue and enqueue source;
  const queue = new Queue();
  queue.enqueue(sourceIndex);

  while (!queue.isEmpty()) {
    //dequeue
    const u = queue.dequeue();

    for (let i = 0; i < graph[u].length; i++) {
      const vCoordinate = graph[u][i]; // coordinate. convert to index
      const v = coordinateToIndex(vCoordinate); // v index;

      if (bfsInfo[v].distance === null) {
        bfsInfo[v].distance = bfsInfo[u].distance + 1;
        bfsInfo[v].predecessor = indexToCoordinate(u); // u needs to be converted back coordinate

        // 				enqueue v
        queue.enqueue(v);
      }
    }
  }

  return bfsInfo;
}

// console.log("Start:", startEgdes);
// console.log("End:", endEdges);
// console.log("working");
// console.log(graph);
// console.log(coordinateToIndex([7,4]))

// console.log(coordinateToIndex([3,3]))

// console.log(adjLists[27]);

// console.log(indexToCoordinate(63))

// console.log(coordinateToIndex([5,3]))

// console.log(doBFS(adjLists, [3, 3]));

function knightMoves([a, b], [c, d]) {
  const moves = [];
  moves.unshift([c, d]);

  const bfsArray = doBFS(adjLists, [a, b]);

  const endIndex = coordinateToIndex([c, d]);
  // console.log(endIndex)

  let predecessor = bfsArray[endIndex].predecessor;
  // console.log(predecessor);
  let predecessorIndex = coordinateToIndex(predecessor);

  while (predecessor !== null) {
    moves.unshift(predecessor);
    predecessor = bfsArray[predecessorIndex].predecessor;
    if (predecessor !== null) {
      predecessorIndex = coordinateToIndex(predecessor);
    }
  }

  let message = `You made it in ${moves.length - 1} moves!  Here's your path:`;

  for (let v of moves) {
    message += `\n ${JSON.stringify(v)}`;
  }
  console.log(message);
}

knightMoves([3, 3], [4, 3]);
