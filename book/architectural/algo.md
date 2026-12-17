problem1 - https://lnkd.in/gvKYD2Mg
problem2 - https://lnkd.in/gSTQK4tH
problem3 - https://lnkd.in/gsN97T7H

𝗣𝗮𝘁𝘁𝗲𝗿𝗻 𝟰 - 𝗖𝘆𝗰𝗹𝗲 𝗗𝗲𝘁𝗲𝗰𝘁𝗶𝗼𝗻
problem1 - https://lnkd.in/g6SCp73p
problem2 - https://lnkd.in/gHRZvqfn
problem3 - https://lnkd.in/gVf9N56q

𝗣𝗮𝘁𝘁𝗲𝗿𝗻 𝟱 - 𝗖𝗼𝗻𝗻𝗲𝗰𝘁𝗲𝗱 𝗖𝗼𝗺𝗽𝗼𝗻𝗲𝗻𝘁𝘀
problem1 - https://lnkd.in/giYhGt49
problem2 - https://lnkd.in/gquzCwJU
problem3 - https://lnkd.in/g_FbSw_V

𝗣𝗮𝘁𝘁𝗲𝗿𝗻 𝟲 - 𝗠𝗶𝗻𝗶𝗺𝘂𝗺 𝗦𝗽𝗮𝗻𝗻𝗶𝗻𝗴 𝗧𝗿𝗲𝗲
problem1 - https://lnkd.in/gww4pifF
problem2 - https://lnkd.in/gVf9N56q

𝗣𝗮𝘁𝘁𝗲𝗿𝗻 𝟳 - 𝗨𝗻𝗶𝗼𝗻 𝗙𝗶𝗻𝗱
problem1 - https://lnkd.in/gSNKn8GE
problem2 - https://lnkd.in/g65JMZr7

𝗣𝗮𝘁𝘁𝗲𝗿𝗻 𝟴 - 𝗚𝗿𝗶𝗱-𝗕𝗮𝘀𝗲𝗱 𝗚𝗿𝗮𝗽𝗵 𝗣𝗿𝗼𝗯𝗹𝗲𝗺𝘀
problem1 - https://lnkd.in/g65JMZr7
problem2 - https://lnkd.in/gxsgb_qi
problem3 - https://lnkd.in/gUxWY2hV

𝗣𝗮𝘁𝘁𝗲𝗿𝗻 𝟵 - 𝗚𝗿𝗮𝗽𝗵 𝗖𝗼𝗹𝗼𝗿𝗶𝗻𝗴
problem1 - https://lnkd.in/gquzCwJU
problem2 - https://lnkd.in/gpNZf7U9


----


# Udemy: Data Structures & Algorithms: Coding Interview Masterclass: Vinoth Parthasarathy

## HASH TABLE

   • Two Sum (find two numbers that add up to target)
   • First non-repeating character
   • Check if two strings are anagrams
   • Count word frequency in a document

## Stack
Undo/Redo, Balanced Parentheses,
   │      │                Browser Back Button, Function Calls

## Queue
Print Jobs, BFS Traversal,
   │                       Task Scheduling, Message Processing  

## Priority Queue
Do I need to always get the MIN or MAX element quickly?
          │
          └── YES
                 → Use a PRIORITY QUEUE (Heap)
                 Examples: Task Scheduling by Priority,
                           Dijkstra's Algorithm, Finding
                           Kth Largest Element

## Tree

The depth of a node is the number of edges from the node to the tree's root node.
A root node will have a depth of 0.

The height of a node is the number of edges on the longest path from the node to a leaf.
A leaf node will have a height of 0.

![alt text](image.png)


Properties of a tree:

The height of a tree would be the height of its root node,
or equivalently, the depth of its deepest node.

The diameter (or width) of a tree is the number of nodes on the longest path between any two leaf nodes. The tree below has a diameter of 6 nodes.

```
boolean searchRec(Node root, int key) {
        if (root == null)
            return false;
        if (root.key == key)
            return true;
        if (root.key < key)
            return searchRec(root.right, key);
        return searchRec(root.left, key);
    }
```

inorder:
```
inorderRec(root.left);
            System.out.print(root.key + " ");
            inorderRec(root.right);
```


insert:
```
if (root == null) {
            root = new Node(key);
            return root;
        }

        if (key < root.key)
            root.left = insertRec(root.left, key);
        else if (key > root.key)
            root.right = insertRec(root.right, key);

        return root;
```


level/bfs

```
// Method to perform Level Order Traversal
void levelOrderTraversal() {
if (root == null) return;

Queue<Node> queue = new LinkedList<>();
queue.add(root);

while (!queue.isEmpty()) {
Node currentNode = queue.poll();
System.out.print(currentNode.data + " ");
if (currentNode.left != null) queue.add(currentNode.left);
if (currentNode.right != null) queue.add(currentNode.right);
}
}
```

## Level-order traversal with recursion

Level-order traversal can also be done without a queue. First calculate the tree height, then call a recursive helper once per level. The helper prints a node when it reaches the requested level; otherwise, it recurses into the left and right children.

```csharp
static void PrintLevelOrder(Node? root)
{
    int height = GetHeight(root);
    for (int level = 0; level < height; level++)
    {
        PrintGivenLevel(root, level);
    }
}

static void PrintGivenLevel(Node? node, int level)
{
    if (node is null)
        return;

    if (level == 0)
    {
        Console.Write($"{node.Data} ");
        return;
    }

    PrintGivenLevel(node.Left, level - 1);
    PrintGivenLevel(node.Right, level - 1);
}

static int GetHeight(Node? node)
{
    if (node is null)
        return 0;
    return 1 + Math.Max(GetHeight(node.Left), GetHeight(node.Right));
}
```

This visits nodes in the same level-by-level order as queue-based breadth-first search. It uses `O(h)` call-stack space, where `h` is the tree height, but may revisit nodes while scanning each level. Queue-based BFS visits each node once and takes `O(n)` time for `n` nodes.

## Graph with an adjacency list

An adjacency list stores, for each vertex, the vertices connected to it. This example represents an **undirected** graph, so `AddEdge` adds each connection in both directions.

```csharp
public sealed class Graph
{
    private readonly List<int>[] _adjacencyList;

    public Graph(int vertexCount)
    {
        _adjacencyList = new List<int>[vertexCount];
        for (int vertex = 0; vertex < vertexCount; vertex++)
        {
            _adjacencyList[vertex] = new List<int>();
        }
    }

    public void AddEdge(int source, int destination)
    {
        _adjacencyList[source].Add(destination);
        _adjacencyList[destination].Add(source);
    }

    public void BreadthFirstSearch(int startVertex)
    {
        bool[] visited = new bool[_adjacencyList.Length];
        Queue<int> queue = new();

        visited[startVertex] = true;
        queue.Enqueue(startVertex);

        while (queue.Count > 0)
        {
            int vertex = queue.Dequeue();
            Console.Write($"{vertex} ");

            foreach (int neighbor in _adjacencyList[vertex])
            {
                if (!visited[neighbor])
                {
                    visited[neighbor] = true;
                    queue.Enqueue(neighbor);
                }
            }
        }
    }

    public void DepthFirstSearch(int startVertex)
    {
        bool[] visited = new bool[_adjacencyList.Length];
        VisitDepthFirst(startVertex, visited);
    }

    private void VisitDepthFirst(int vertex, bool[] visited)
    {
        visited[vertex] = true;
        Console.Write($"{vertex} ");

        foreach (int neighbor in _adjacencyList[vertex])
        {
            if (!visited[neighbor])
            {
                VisitDepthFirst(neighbor, visited);
            }
        }
    }

    public void Print()
    {
        for (int vertex = 0; vertex < _adjacencyList.Length; vertex++)
        {
            Console.Write($"Adjacency list of vertex {vertex}: ");
            foreach (int neighbor in _adjacencyList[vertex])
            {
                Console.Write($"-> {neighbor} ");
            }
            Console.WriteLine();
        }
    }
}

Graph graph = new(vertexCount: 5);
graph.AddEdge(0, 1);
graph.AddEdge(0, 4);
graph.AddEdge(1, 2);
graph.AddEdge(1, 3);
graph.AddEdge(1, 4);
graph.AddEdge(2, 3);
graph.AddEdge(3, 4);
graph.Print();
graph.BreadthFirstSearch(startVertex: 0);
Console.WriteLine();
graph.DepthFirstSearch(startVertex: 0);
```

`BreadthFirstSearch` visits vertices reachable from the start vertex in breadth-first order. It marks each vertex visited when enqueuing it, so a vertex is queued at most once. `DepthFirstSearch` follows a path as far as possible before backtracking; its recursive helper marks and prints each vertex before visiting unvisited neighbors. Both searches visit only vertices reachable from the start vertex and take `O(V + E)` time in the worst case. For a directed graph, add only `destination` to the source vertex's list; do not add the reverse edge. The adjacency-list representation uses `O(V + E)` space for `V` vertices and `E` edges.


## Algo
"Find the shortest path"
Unweighted graph ............. BFS (using Queue)
Weighted graph (no negatives)  Dijkstra's Algorithm
Specific target point ........ A* Algorithm

### Dijkstra's algorithm

Dijkstra's algorithm finds the shortest distances from one start vertex in a weighted graph with **non-negative edge weights**. Store each edge as a destination and weight, and use a priority queue to process the vertex with the smallest known distance first.

```csharp
static int[] Dijkstra(List<(int To, int Weight)>[] graph, int start)
{
    int[] distance = Enumerable.Repeat(int.MaxValue, graph.Length).ToArray();
    PriorityQueue<int, int> queue = new();

    distance[start] = 0;
    queue.Enqueue(start, priority: 0);

    while (queue.TryDequeue(out int vertex, out int queuedDistance))
    {
        // Ignore an outdated queue entry if a shorter route was found later.
        if (queuedDistance != distance[vertex])
            continue;

        foreach ((int next, int weight) in graph[vertex])
        {
            if (weight < 0)
                throw new ArgumentException("Dijkstra's algorithm requires non-negative weights.");

            int candidate = distance[vertex] + weight;
            if (candidate < distance[next])
            {
                distance[next] = candidate;
                queue.Enqueue(next, priority: candidate);
            }
        }
    }

    return distance; // int.MaxValue means unreachable.
}

List<(int To, int Weight)>[] weightedGraph =
[
    [(1, 4), (2, 1)], // Edges from vertex 0
    [(3, 1)],         // Edges from vertex 1
    [(1, 2), (3, 5)], // Edges from vertex 2
    []                // Edges from vertex 3
];

int[] distances = Dijkstra(weightedGraph, start: 0);
Console.WriteLine(string.Join(", ", distances)); // 0, 3, 1, 4
```

For an undirected graph, add each weighted edge to both endpoint lists. With an adjacency list and priority queue, the usual running time is `O((V + E) log V)`.

### A* search on a grid

A* finds a path from a start to a goal by prioritizing positions with the lowest `f = g + h`, where `g` is the cost so far and `h` estimates the remaining cost. This example uses four-direction movement, unit-cost steps, and Manhattan distance; `true` cells are blocked. Manhattan distance is appropriate here because diagonal moves are not allowed and each move costs one.

```csharp
static List<(int Row, int Col)>? AStar(
    bool[,] blocked,
    (int Row, int Col) start,
    (int Row, int Col) goal)
{
    int rows = blocked.GetLength(0);
    int cols = blocked.GetLength(1);
    if (start.Row < 0 || start.Row >= rows || start.Col < 0 || start.Col >= cols ||
        goal.Row < 0 || goal.Row >= rows || goal.Col < 0 || goal.Col >= cols ||
        blocked[start.Row, start.Col] || blocked[goal.Row, goal.Col])
        return null;

    int Heuristic((int Row, int Col) point) =>
        Math.Abs(point.Row - goal.Row) + Math.Abs(point.Col - goal.Col);

    (int Row, int Col)[] moves = [(1, 0), (-1, 0), (0, 1), (0, -1)];
    Dictionary<(int Row, int Col), int> cost = new() { [start] = 0 };
    Dictionary<(int Row, int Col), (int Row, int Col)> cameFrom = new();
    PriorityQueue<(int Row, int Col), int> open = new();
    open.Enqueue(start, Heuristic(start));

    while (open.TryDequeue(out var current, out _))
    {
        if (current == goal)
        {
            List<(int Row, int Col)> path = [goal];
            while (path[^1] != start)
                path.Add(cameFrom[path[^1]]);
            path.Reverse();
            return path;
        }

        foreach (var move in moves)
        {
            var next = (Row: current.Row + move.Row, Col: current.Col + move.Col);
            if (next.Row < 0 || next.Row >= rows || next.Col < 0 || next.Col >= cols ||
                blocked[next.Row, next.Col])
                continue;

            int newCost = cost[current] + 1;
            if (!cost.TryGetValue(next, out int oldCost) || newCost < oldCost)
            {
                cost[next] = newCost;
                cameFrom[next] = current;
                open.Enqueue(next, newCost + Heuristic(next));
            }
        }
    }

    return null; // No route exists.
}

bool[,] walls = new bool[5, 5];
walls[1, 1] = true;
walls[1, 2] = true;
walls[1, 3] = true;

var route = AStar(walls, start: (0, 0), goal: (4, 4));
Console.WriteLine(route is null
    ? "No route found."
    : string.Join(" -> ", route));
```

When the heuristic never overestimates the remaining cost, A* returns an optimal path. In this grid, Manhattan distance meets that condition. Dijkstra's algorithm is equivalent to A* with `h = 0`; A* can explore fewer vertices when its heuristic guides it toward the goal.
