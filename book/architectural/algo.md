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
