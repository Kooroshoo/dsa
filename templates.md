## Hash Map

**Best for:** Fast lookup and counting.

```python
hashmap = {}

hashmap[key] = value                    # insert/update
hashmap[key]                            # lookup
hashmap.get(key, default)               # safe lookup
key in hashmap                          # contains
hashmap.pop(key)                        # remove

for key, value in hashmap.items():      # iterate
    pass
```

```python
hashset = set()

hashset.add(value)                      # insert
value in hashset                        # contains
hashset.remove(value)                   # remove
hashset.discard(value)                  # safe remove

for value in hashset:                   # iterate
    pass
```

**Note:** A `set` is just a `dict` that only stores keys (no values).

## Seen

**Best for:** Detecting duplicates or already-visited values.

**Time:** $O(n)$ · **Space:** $O(n)$

```python
seen = set()

for x in arr:
    if x in seen:
        ...                             # x appeared before
    seen.add(x)
```

**Note:** Use a dict instead of a set to store extra info.

## Frequency

**Best for:** Counting how many of each item, or grouping items that share a key.

**Time:** $O(n)$ · **Space:** $O(k)$ (k = distinct values)

```python
count = {}                              # key -> count

for x in arr:
    count[x] = count.get(x, 0) + 1
```

```python
groups = {}                             # key -> items

for x in arr:
    key = ...                           # what the items share
    if key not in groups:
        groups[key] = []
    groups[key].append(x)
```

## Complement

**Best for:** Finding a pair, or a subarray, that adds up to a target.

**Time:** $O(n)$ · **Space:** $O(n)$

```python
seen = {}                               # key -> index or count

for x in arr:
    key = ...
    complement = target - key
    if complement in seen:
        ...                             # complement found
    seen[key] = ...
```

## Prefix Sum

**Best for:** Finding the sum of any subarray in $O(1)$.

**Time:** $O(n)$ · **Space:** $O(n)$

```python
prefix = [0]

for x in arr:
    prefix.append(prefix[-1] + x)       # running total

prefix[j] - prefix[i]                   # sum of arr[i:j]
```

**Note:** Add a hash map to count subarrays with a target sum.

## Two Pointers

**Best for:** Scanning in a single pass.

## Opposite Ends

**Best for:** Comparing pairs from both ends of an array or string.

**Time:** $O(n)$ · **Space:** $O(1)$

```python
left, right = 0, len(arr) - 1

while left < right:
    ...                                 # check the pair
    if ...:                             # which side to move
        left += 1
    else:
        right -= 1
```

## Same Direction

**Best for:** Editing an array in place, moving both pointers forward.

**Time:** $O(n)$ · **Space:** $O(1)$

```python
write = 0

for read in range(len(arr)):
    if ...:                             # keep arr[read]
        arr[write] = arr[read]
        write += 1

return write                            # new length
```

## Sliding Window

**Best for:** Finding the best subarray or substring by expanding and shrinking a window.

**Time:** $O(n)$ · **Space:** $O(k)$ (k = items in the window)

```python
left = 0
window = ...                            # sum, counter, set or dict
best = ...

for right in range(len(arr)):           # expand window
    ...                                 # add arr[right] to window
    while ...:                          # shrink while invalid
        ...                             # remove arr[left] from window
        left += 1
    ...                                 # update best
```

**Note:** Track the window with a sum, counter, set or dict.

## Linked List Reversal

**Best for:** Reversing a linked list in place.

**Time:** $O(n)$ · **Space:** $O(1)$

```python
prev, curr = None, head

while curr:
    nxt = curr.next                     # save next
    curr.next = prev                    # reverse the link
    prev = curr
    curr = nxt

return prev                             # new head
```

## Fast & Slow Pointers

**Best for:** Finding a cycle or the middle of a linked list using a fast and a slow pointer.

**Time:** $O(n)$ · **Space:** $O(1)$

```python
slow = fast = head

while fast and fast.next:
    slow = slow.next                    # 1 step
    fast = fast.next.next               # 2 steps
    ...                                 # check slow and fast
```

**Note:** If the loop ends, `slow` is at the middle. If `slow` meets `fast`, there's a cycle.

## Merge

**Best for:** Merging two sorted arrays or linked lists into one.

**Time:** $O(n + m)$ · **Space:** $O(n + m)\ /\ O(1)$ (arrays / linked lists)

```python
i, j = 0, 0
result = []

while i < len(a) and j < len(b):
    if a[i] <= b[j]:                    # a[i] is smaller
        result.append(a[i])
        i += 1
    else:
        result.append(b[j])
        j += 1

return result + a[i:] + b[j:]           # add what's left
```

```python
dummy = tail = ListNode()               # placeholder head

while a and b:
    if a.val <= b.val:                  # a is smaller
        tail.next = a
        a = a.next
    else:
        tail.next = b
        b = b.next
    tail = tail.next                    # move to the end

tail.next = a or b                      # add what's left
return dummy.next                       # merged head
```

## Binary Search

**Best for:** Fast search in sorted data.

## Classic Binary Search

**Best for:** Finding a target in a sorted array.

**Time:** $O(\log n)$ · **Space:** $O(1)$

```python
left, right = 0, len(arr) - 1

while left <= right:
    mid = (left + right) // 2
    if ...:                             # mid is the target
        return mid
    elif ...:                           # target is on the right
        left = mid + 1
    else:
        right = mid - 1

return ...                              # not found
```

## Binary Search on Answer

**Best for:** Finding the smallest or largest value that works.

**Time:** $O(n \log R)$ · **Space:** $O(1)$ (R = range of answers, each check is O(n))

```python
left, right = ..., ...                  # range of possible answers

while left < right:
    mid = (left + right) // 2
    if ...:                             # mid works
        right = mid                     # try smaller
    else:
        left = mid + 1                  # try bigger

return left                             # smallest that works
```

**Note:** For the largest:

- `mid = (left + right + 1) // 2`
- `left = mid`
- `right = mid - 1`

## Stack

**Best for:** Last-in, first-out processing.

```python
stack = []

stack.append(x)                         # push
stack.pop()                             # pop
stack[-1]                               # peek
not stack                               # is empty
```

## Matching

**Best for:** Matching each item with the most recent one.

**Time:** $O(n)$ · **Space:** $O(n)$

```python
stack = []

for x in arr:
    if stack and ...:                   # x and stack[-1] match
        stack.pop()                     # remove the pair
    else:
        stack.append(x)                 # x has no match yet
```

## Monotonic :: Monotonic Stack

**Best for:** Finding the next greater or smaller element in an array.

**Time:** $O(n)$ · **Space:** $O(n)$

```python
stack = []

for i, x in enumerate(arr):
    while stack and x > arr[stack[-1]]: # x is greater
        j = stack.pop()
        ...                             # answer for arr[j]
    stack.append(i)
```

**Note:** For the next smaller, use `<`.

## DFS :: Depth-First Search

**Best for:** Exploring one path at a time.

```python
stack = [start]

while stack:
    node = stack.pop()                  # newest first → goes deep
    ...                                 # process node
    for neighbour in ...:
        stack.append(neighbour)
```

```python
def dfs(node):
    ...                                 # process node
    for neighbour in ...:
        dfs(neighbour)
```

**Note:** Recursion is more common.

## Tree DFS :: Tree Depth-First Search

**Best for:** Visiting every node in a tree.

**Time:** $O(n)$ · **Space:** $O(h)$ (h = tree height)

```python
def dfs(node):
    if not node:
        return ...

    # print(node.val)                   # pre-order
    left = dfs(node.left)
    # print(node.val)                   # in-order
    right = dfs(node.right)
    # print(node.val)                   # post-order

    return ...                          # result for this subtree
```

**Note:** No `visited` set needed: a tree has no cycles.

## BST :: Binary Search Tree

**Best for:** Searching a binary search tree by going left or right.

**Time:** $O(h)$ · **Space:** $O(1)$ (h = tree height)

```python
node = root

while node:
    if target == node.val:              # found
        return node
    elif target < node.val:             # go left
        node = node.left
    else:
        node = node.right
```

**Note:** In-order DFS visits a BST in sorted order.

## Grid DFS :: Grid Depth-First Search

**Best for:** Visiting every connected cell on a grid.

**Time:** $O(m \cdot n)$ · **Space:** $O(m \cdot n)$

```python
rows, cols = len(grid), len(grid[0])
visited = set()
stack = [(start_r, start_c)]

while stack:
    r, c = stack.pop()

    if not (0 <= r < rows and 0 <= c < cols):
        continue
    if (r, c) in visited or ...:
        continue

    visited.add((r, c))
    ...                                 # process cell

    stack.append((r + 1, c))            # down
    stack.append((r - 1, c))            # up
    stack.append((r, c + 1))            # right
    stack.append((r, c - 1))            # left
```

```python
rows, cols = len(grid), len(grid[0])
visited = set()

def dfs(r, c):
    if not (0 <= r < rows and 0 <= c < cols):
        return
    if (r, c) in visited or ...:
        return

    visited.add((r, c))
    ...                                 # process cell

    dfs(r + 1, c)                       # down
    dfs(r - 1, c)                       # up
    dfs(r, c + 1)                       # right
    dfs(r, c - 1)                       # left
```

## Graph DFS :: Graph Depth-First Search

**Best for:** Visiting every connected node in a graph.

**Time:** $O(V + E)$ · **Space:** $O(V + E)$

```python
graph = {node: [] for node in range(n)}

for a, b in edges:
    graph[a].append(b)
    graph[b].append(a)                  # skip for directed graphs

visited = set()
stack = [start]

while stack:
    node = stack.pop()

    if node in visited:
        continue

    visited.add(node)
    ...                                 # process node

    for neighbour in graph[node]:
        stack.append(neighbour)
```

```python
graph = {node: [] for node in range(n)}

for a, b in edges:
    graph[a].append(b)
    graph[b].append(a)                  # skip for directed graphs

visited = set()

def dfs(node):
    if node in visited:
        return

    visited.add(node)
    ...                                 # process node

    for neighbour in graph[node]:
        dfs(neighbour)
```

## Backtracking

**Best for:** Generating every subset, combination or permutation.

**Time:** $O(2^n)$ · **Space:** $O(n)$ (n! for permutations)

```python
result, path = [], []

def backtrack(i):
    if ...:                             # path is complete
        result.append(path[:])
        return

    for choice in ...:
        path.append(choice)             # choose
        backtrack(...)                  # explore
        path.pop()                      # undo
```

**Note:** Append `path[:]`, a copy, since `path` keeps changing.

## BFS :: Breadth-First Search

**Best for:** Exploring one level at a time.

```python
queue = deque([start])                  # from collections import deque

while queue:
    node = queue.popleft()              # oldest first → goes wide
    ...                                 # process node
    for neighbour in ...:
        queue.append(neighbour)
```

**Note:** Don't use a list: `pop(0)` is $O(N)$.

## Tree BFS :: Tree Breadth-First Search

**Best for:** Visiting a tree level by level.

**Time:** $O(n)$ · **Space:** $O(w)$ (w = widest level)

```python
queue = deque([root])

while queue:
    for _ in range(len(queue)):         # one level
        node = queue.popleft()
        ...                             # process node

        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)
```

## Grid BFS :: Grid Breadth-First Search

**Best for:** Finding the fewest steps on a grid.

**Time:** $O(m \cdot n)$ · **Space:** $O(m \cdot n)$

```python
rows, cols = len(grid), len(grid[0])
visited = set()
queue = deque([(start_r, start_c, 0)])  # row, col, steps

while queue:
    r, c, steps = queue.popleft()

    if not (0 <= r < rows and 0 <= c < cols):
        continue
    if (r, c) in visited or ...:
        continue

    visited.add((r, c))
    ...                                 # process cell

    queue.append((r + 1, c, steps + 1)) # down
    queue.append((r - 1, c, steps + 1)) # up
    queue.append((r, c + 1, steps + 1)) # right
    queue.append((r, c - 1, steps + 1)) # left
```

## Graph BFS :: Graph Breadth-First Search

**Best for:** Finding the fewest steps between nodes.

**Time:** $O(V + E)$ · **Space:** $O(V + E)$

```python
graph = {node: [] for node in range(n)}

for a, b in edges:
    graph[a].append(b)
    graph[b].append(a)                  # skip for directed graphs

visited = set()
queue = deque([(start, 0)])             # node, steps

while queue:
    node, steps = queue.popleft()

    if node in visited:
        continue

    visited.add(node)
    ...                                 # process node

    for neighbour in graph[node]:
        queue.append((neighbour, steps + 1))
```

## Topological Sort

**Best for:** Ordering tasks so each comes after its prerequisites.

**Time:** $O(V + E)$ · **Space:** $O(V + E)$

```python
graph = {node: [] for node in range(n)}
indegree = [0] * n

for a, b in edges:                      # a comes before b
    graph[a].append(b)
    indegree[b] += 1

queue = deque(node for node in range(n) if indegree[node] == 0)
order = []

while queue:
    node = queue.popleft()
    order.append(node)

    for neighbour in graph[node]:
        indegree[neighbour] -= 1
        if indegree[neighbour] == 0:    # all prerequisites done
            queue.append(neighbour)
```

**Note:** If `len(order) < n`, there's a cycle.

## Heap

**Best for:** Fast access to the smallest or largest.

```python
heap = []

heapq.heappush(heap, x)                 # add, O(log n)
heapq.heappop(heap)                     # remove the smallest, O(log n)
heap[0]                                 # peek the smallest
```

**Note:** Python only has a min-heap. Push `-x` to get a max-heap.

## Top K

**Best for:** Finding the k largest, smallest or most frequent items.

**Time:** $O(n \log k)$ · **Space:** $O(k)$

```python
heap = []                               # the k largest so far

for x in arr:
    heapq.heappush(heap, x)
    if len(heap) > k:
        heapq.heappop(heap)
```

**Note:** `heap[0]` is the kth largest. For the k smallest, push `-x`.

## K-way Merge

**Best for:** Merging k sorted lists into one sorted list.

**Time:** $O(N \log k)$ · **Space:** $O(k)$ (N = total items)

```python
heap = [(arr[0], i, 0) for i, arr in enumerate(lists) if arr]
heapq.heapify(heap)
result = []

while heap:
    val, i, j = heapq.heappop(heap)     # smallest front item
    result.append(val)
    if j + 1 < len(lists[i]):           # list i has more
        heapq.heappush(heap, (lists[i][j + 1], i, j + 1))
```

**Note:** For linked lists, push `(node.val, i, node)` and move with `.next`.

## Two Heaps

**Best for:** Tracking the median of a changing set of numbers.

**Time:** $O(\log n)$ · **Space:** $O(n)$ (per add)

```python
small, large = [], []                   # max-heap, min-heap

def add(x):
    heapq.heappush(small, -x)
    heapq.heappush(large, -heapq.heappop(small))
    if len(large) > len(small):         # rebalance
        heapq.heappush(small, -heapq.heappop(large))

def median():
    if len(small) > len(large):
        return -small[0]
    return (-small[0] + large[0]) / 2
```

**Note:** `small` holds the lower half, `large` the upper half.

## DP :: Dynamic Programming

**Best for:** Reusing answers to subproblems.

## 1D DP :: 1D Dynamic Programming

**Best for:** Building each answer from the previous ones.

**Time:** $O(n)$ · **Space:** $O(n)$

```python
memo = {}                               # top-down: recursion + memoization

def dp(i):
    if i in memo:
        return memo[i]
    if ...:                             # base case
        return ...

    memo[i] = ...                       # recurse: dp(smaller i)
    return memo[i]
```

```python
dp = [0] * (n + 1)                      # bottom-up: loop + tabulation
dp[0] = ...                             # base case

for i in range(1, n + 1):
    dp[i] = ...                         # from earlier dp values
```

**Note:** Use bottom-up for large n.

## 2D DP :: 2D Dynamic Programming

**Best for:** Building each answer from previous ones in a table.

**Time:** $O(m \cdot n)$ · **Space:** $O(m \cdot n)$

```python
memo = {}                               # top-down: recursion + memoization

def dp(r, c):
    if (r, c) in memo:
        return memo[r, c]
    if ...:                             # base case
        return ...

    memo[r, c] = ...                    # recurse: dp(smaller r, c)
    return memo[r, c]
```

```python
dp = [[0] * cols for _ in range(rows)]  # bottom-up: loop + tabulation
...                                     # base cases: first row and column

for r in range(1, rows):
    for c in range(1, cols):
        dp[r][c] = ...                  # from earlier dp values
```

**Note:** Use bottom-up for large n.
