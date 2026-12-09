J.addQ('coll', [
['coll-overview', 'What are the three main parts of the Collections Framework?', [
  ['Interfaces (Collection, List, Set, Map…)', 1, 'They define what operations exist.'],
  ['Implementations (ArrayList, HashSet, HashMap…)', 1, 'Concrete data structures.'],
  ['Algorithms (Collections.sort, shuffle…)', 1, 'Reusable operations.'],
  ['JDBC drivers', 0, 'Unrelated.']],
 'Interfaces + implementations + algorithms.'],
['coll-overview', 'Why declare `List<String> l = new ArrayList<>();` rather than `ArrayList<String> l = …`?', [
  ['The rest of the code depends only on the interface', 1, 'Lower coupling.'],
  ['The implementation can be switched in one place', 1, 'e.g. to LinkedList.'],
  ['ArrayList cannot be a variable type', 0, 'It can.'],
  ['It is faster', 0, 'Same object, same speed.']],
 'Program to interfaces.'],
['coll-overview', 'Which methods are declared in `Collection<E>`?', [
  ['add, remove, contains, size, isEmpty', 1, 'Single-element operations.'],
  ['addAll, removeAll, retainAll, containsAll, clear', 1, 'Bulk operations.'],
  ['iterator(), toArray()', 1, 'Traversal and arrays.'],
  ['get(int index)', 0, 'Only List has indexes.']],
 'Collection = the common operations of all groups of elements.'],
['coll-overview', 'Which are true about `Collection`?', [
  ['List, Set and Queue extend it', 1, 'Correct.'],
  ['Map extends it', 0, 'Map is separate.'],
  ['It extends Iterable, so every collection works in a for-each loop', 1, 'Correct.'],
  ['It is often used as a parameter type to accept any collection', 1, 'e.g. addAll(Collection<? extends E>).']],
 'Collection is the root interface for element groups.'],
['lists', 'Which are true about the List interface?', [
  ['Elements are ordered by position (index)', 1, 'Correct.'],
  ['Duplicates are allowed', 1, 'Correct.'],
  ['List extends Set', 0, 'Both extend Collection.'],
  ['It has get(int) and add(int, E)', 1, 'Positional methods.']],
 'List = indexed sequence with duplicates. Ordered ≠ sorted.'],
['lists', 'When should you prefer LinkedList over ArrayList?', [
  ['Many insertions/removals at the beginning or end', 1, 'O(1) at both ends.'],
  ['Frequent random access with get(i)', 0, 'LinkedList.get(i) walks the list — O(n).'],
  ['When you need queue/deque operations like addFirst, pollLast', 1, 'It implements Deque.'],
  ['Many insertions/removals while iterating with a ListIterator', 1, 'Relinking is O(1) at the cursor.']],
 'LinkedList: cheap at the ends/cursor, slow random access.'],
['lists', 'Which methods exist in LinkedList but not in the List interface?', [
  ['addFirst / addLast', 1, 'From Deque.'],
  ['getFirst / getLast', 1, 'From Deque.'],
  ['trimToSize', 0, 'ArrayList only.'],
  ['removeFirst / removeLast', 1, 'From Deque.']],
 'LinkedList adds Deque methods.'],
['lists', 'Which are true about ArrayList?', [
  ['It is backed by a dynamically growing array', 1, 'Correct.'],
  ['get(i) is constant time', 1, 'Direct array index.'],
  ['Inserting at index 0 shifts all other elements', 1, 'O(n).'],
  ['It is synchronized', 0, 'No; Vector was the old synchronized one.']],
 'ArrayList = dynamic array.'],
['lists', 'A LinkedList in Java is…', [
  ['Doubly linked: each node knows next and previous', 1, 'Correct.'],
  ['Singly linked', 0, 'It is doubly linked.'],
  ['Backed by an array', 0, 'That is ArrayList.'],
  ['Efficient for sequential traversal', 1, 'Correct.']],
 'Doubly linked nodes.'],
['lists', 'What is printed?', [
  ['[30]', 1, 'remove(1) removes INDEX 1 (20); remove(Integer.valueOf(10)) removes the OBJECT 10.'],
  ['[20]', 0, 'Wrong.'],
  ['[10, 30]', 0, 'Wrong.'],
  ['[]', 0, 'Wrong.']],
 'remove(int) = by index; remove(Object) = by value.',
 `List<Integer> l = new ArrayList<>(List.of(10, 20, 30));
l.remove(1);
l.remove(Integer.valueOf(10));
System.out.println(l);`],
['lists', 'Which List methods return/modify by position?', [
  ['get(int index)', 1, 'Returns element at index.'],
  ['set(int index, E e)', 1, 'Replaces, returns old element.'],
  ['add(int index, E e)', 1, 'Inserts, shifting the rest.'],
  ['contains(Object o)', 0, 'Searches by value.']],
 'Positional access is what List adds.'],
['lists', '`list.indexOf(x)` when x is absent returns…', [
  ['-1', 1, 'Correct.'],
  ['null', 0, 'Returns int.'],
  ['throws NoSuchElementException', 0, 'No.'],
  ['0', 0, 'No.']],
 'indexOf/lastIndexOf → -1 if absent.'],
['lists', 'About `subList(from, to)`:', [
  ['from is inclusive, to is exclusive', 1, 'Correct.'],
  ['It returns a view backed by the original list', 1, 'Changes show in both.'],
  ['It returns an independent copy', 0, 'It is a view.'],
  ['`l.subList(0, l.size())` covers the whole list', 1, 'Correct.']],
 'subList is a view [from, to).'],
['iterator', 'Which are methods of Iterator?', [
  ['hasNext()', 1, 'Is there another element?'],
  ['next()', 1, 'Returns the next element.'],
  ['add(E e)', 0, 'Only ListIterator has add.'],
  ['remove()', 1, 'Removes the last element returned by next().']],
 'hasNext, next, remove.'],
['iterator', 'Removing elements while iterating a list. Which is safe?', [
  ['iterator.remove() inside while(it.hasNext())', 1, 'The official safe way.'],
  ['list.remove(x) inside a for-each loop over the same list', 0, 'ConcurrentModificationException.'],
  ['list.removeIf(x -> cond)', 1, 'Built-in bulk removal.'],
  ['iterator.remove() twice after one next()', 0, 'IllegalStateException.']],
 'Modify through the iterator, or use removeIf.'],
['iterator', 'What does next() do when there are no more elements?', [
  ['Throws NoSuchElementException', 1, 'Call hasNext() first.'],
  ['Returns null', 0, 'No.'],
  ['Restarts from the beginning', 0, 'No.'],
  ['Returns the last element again', 0, 'No.']],
 'Check hasNext() before next().'],
['iterator', 'Which are true about ListIterator?', [
  ['It can move backwards with hasPrevious()/previous()', 1, 'Correct.'],
  ['add() inserts at the cursor', 1, 'Before the element next() would return.'],
  ['set() replaces the last element returned', 1, 'Correct.'],
  ['It is available for every Set', 0, 'Only for List.']],
 'ListIterator = bidirectional, with add/set.'],
['iterator', 'What is printed?', [
  ['[Dick, Harry, Juliet, Nina, Tom]', 1, 'add inserts before the cursor; next() returns Romeo; remove() deletes Romeo.'],
  ['[Dick, Harry, Romeo, Juliet, Nina, Tom]', 0, 'Romeo was removed.'],
  ['[Dick, Juliet, Nina, Romeo, Tom]', 0, 'Wrong position.'],
  ['IllegalStateException', 0, 'remove() follows a next().']],
 'The cursor sits between elements.',
 `List<String> staff = new LinkedList<>(List.of("Dick", "Harry", "Romeo", "Tom"));
ListIterator<String> it = staff.listIterator();
it.next(); it.next();
it.add("Juliet"); it.add("Nina");
it.next();
it.remove();
System.out.println(staff);`],
['iterator', 'Why use an Iterator instead of indexes?', [
  ['It works for any collection, including Sets without indexes', 1, 'Uniform traversal.'],
  ['It hides the internal structure of the collection', 1, 'Encapsulation (Iterator pattern).'],
  ['It is the only safe way to remove during traversal', 1, 'Correct.'],
  ['It makes the collection sorted', 0, 'No.']],
 'Iterator = uniform, safe traversal.'],
['sets', 'Which statements about Set are true?', [
  ['It cannot contain duplicates', 1, 'Correct.'],
  ['add() of a duplicate throws an exception', 0, 'It is ignored.'],
  ['add() of a duplicate returns false', 1, 'Correct.'],
  ['HashSet, LinkedHashSet and TreeSet implement Set', 1, 'Correct.']],
 'Set = no duplicates.'],
['sets', 'HashSet vs LinkedHashSet vs TreeSet iteration order:', [
  ['HashSet: no guaranteed order', 1, 'Depends on hashing.'],
  ['LinkedHashSet: insertion order', 1, 'Hash table + linked list.'],
  ['TreeSet: sorted order', 1, 'In-order tree traversal.'],
  ['All three keep insertion order', 0, 'Only LinkedHashSet.']],
 'Hash = none, Linked = insertion, Tree = sorted.'],
['sets', 'Your class Order is used in a HashSet. What is needed so duplicates are removed?', [
  ['Override equals()', 1, 'Defines which orders are the same.'],
  ['Override hashCode() consistently with equals()', 1, 'Equal orders must land in the same bucket.'],
  ['Implement Comparable', 0, 'Needed for TreeSet, not HashSet.'],
  ['Implement Serializable', 0, 'Irrelevant.']],
 'HashSet uses hashCode + equals.'],
['sets', 'You add Order objects to a TreeSet without a Comparator. Which are true?', [
  ['Order must implement Comparable<Order>, otherwise add() throws ClassCastException', 1, 'It compiles but fails at run time.'],
  ['TreeSet uses hashCode() to find duplicates', 0, 'It never calls hashCode.'],
  ['Orders whose compareTo returns 0 are treated as duplicates', 1, 'So compareTo should be consistent with equals.'],
  ['Iteration returns the orders sorted', 1, 'In-order traversal.']],
 'TreeSet = compareTo.'],
['sets', 'What is printed?', [
  ['[Bernadine, Clara, Gene]', 1, 'Sorted alphabetically; duplicate Gene ignored.'],
  ['[Gene, Clara, Bernadine, Gene]', 0, 'No duplicates in a Set.'],
  ['[Gene, Clara, Bernadine]', 0, 'TreeSet sorts.'],
  ['Unpredictable order', 0, 'That is HashSet.']],
 'TreeSet sorts and removes duplicates.',
 `Set<String> s = new TreeSet<>();
s.add("Gene"); s.add("Clara"); s.add("Bernadine"); s.add("Gene");
System.out.println(s);`],
['sets', 'What is printed?', [
  ['[a, bb, ddd]', 1, '"cc" has the same length as "bb" → compare returns 0 → treated as duplicate.'],
  ['[a, bb, cc, ddd]', 0, 'cc is rejected.'],
  ['[bb, a, cc, ddd]', 0, 'TreeSet sorts.'],
  ['[ddd, bb, a]', 0, 'Ascending.']],
 'A Comparator also decides duplicates in a TreeSet.',
 `Set<String> s = new TreeSet<>(Comparator.comparing(String::length));
s.addAll(List.of("bb", "a", "cc", "ddd"));
System.out.println(s);`],
['sets', 'What is printed? (P has no equals/hashCode)', [
  ['2', 1, 'Two distinct objects by identity.'],
  ['1', 0, 'Would need equals/hashCode.'],
  ['0', 0, 'Both were added.'],
  ['Compile error', 0, 'Valid.']],
 'Without equals/hashCode, every object is unique.',
 `class P { String n; P(String n) { this.n = n; } }
Set<P> s = new HashSet<>();
s.add(new P("a")); s.add(new P("a"));
System.out.println(s.size());`],
['sets', 'Set operations with bulk methods:', [
  ['`a.addAll(b)` → union', 1, 'Correct.'],
  ['`a.retainAll(b)` → intersection', 1, 'Correct.'],
  ['`a.removeAll(b)` → difference', 1, 'Correct.'],
  ['`a.containsAll(b)` → union', 0, 'It tests subset.']],
 'Bulk methods = set algebra.'],
['sets', 'Removing duplicates from a List and then sorting:', [
  ['`new HashSet<>(list)` removes duplicates', 1, 'Correct.'],
  ['`new TreeSet<>(set)` sorts them', 1, 'Correct (needs Comparable).'],
  ['`new LinkedList<>(set)` removes duplicates', 0, 'Lists keep duplicates.'],
  ['`new TreeSet<>(list)` does both at once', 1, 'Correct.']],
 'Copy constructors convert between collections.'],
['hashing', 'About hash tables:', [
  ['An element\'s bucket is computed from its hashCode', 1, 'Correct.'],
  ['Two equal objects may safely be stored in different buckets', 0, 'Then duplicates/lookups fail.'],
  ['If a.equals(b) then a.hashCode() == b.hashCode() must hold', 1, 'The contract.'],
  ['If a.hashCode() == b.hashCode() then a.equals(b) must be true', 0, 'Collisions are allowed.']],
 'Equal ⇒ same hash; same hash ⇏ equal.'],
['hashing', 'Average time of contains() in a HashSet with a good hashCode?', [
  ['O(1)', 1, 'Constant on average.'],
  ['O(log n)', 0, 'TreeSet.'],
  ['O(n)', 0, 'List — or a HashSet with a terrible hashCode.'],
  ['O(n log n)', 0, 'No.']],
 'Hashing → O(1).'],
['hashing', '`public int hashCode() { return 15; }` — which are true?', [
  ['It is legal (doesn\'t break the contract)', 1, 'Equal objects do get equal hashes.'],
  ['All objects end in one bucket', 1, 'Every hash is the same.'],
  ['Operations degrade to O(n)', 1, 'One long chain.'],
  ['Duplicates will be kept', 0, 'equals still detects them, just slowly.']],
 'Legal but terrible.'],
['hashing', 'Which fields should equals/hashCode use?', [
  ['The same fields in both', 1, 'Otherwise the contract breaks.'],
  ['Fields that identify the object (e.g. orderId)', 1, 'Correct.'],
  ['Fields that don\'t change while the object is in a hash collection', 1, 'Otherwise it gets "lost" in the wrong bucket.'],
  ['A random number generated in the constructor', 0, 'Equal objects would differ.']],
 'Same, identifying, stable fields.'],
['hashing', 'Which use a hash table internally?', [
  ['HashSet', 1, 'Yes.'],
  ['HashMap', 1, 'Yes.'],
  ['Hashtable', 1, 'Yes (legacy, synchronized).'],
  ['TreeMap', 0, 'Red-black tree.']],
 'Hash* classes.'],
['hashing', 'A key object in a HashMap is mutated (a field used in hashCode changes). What may happen?', [
  ['get(key) may no longer find it', 1, 'The new hash points to another bucket.'],
  ['The map automatically rehashes it', 0, 'No.'],
  ['containsKey may return false', 1, 'Same reason.'],
  ['Nothing', 0, 'It can break lookups.']],
 'Never mutate hash keys.'],
['maps', 'Which are true about Map?', [
  ['Map extends Collection', 0, 'Separate hierarchy.'],
  ['Keys are unique', 1, 'Correct.'],
  ['put with an existing key replaces the value', 1, 'And returns the old value.'],
  ['get with a missing key throws NoSuchElementException', 0, 'It returns null.']],
 'Map = unique keys → values.'],
['maps', 'Map implementations:', [
  ['HashMap — no guaranteed order', 1, 'Correct.'],
  ['TreeMap — keys sorted', 1, 'SortedMap, red-black tree.'],
  ['LinkedHashMap — insertion order', 1, 'Correct.'],
  ['Hashtable — not synchronized, allows null keys', 0, 'Legacy synchronized, no null keys/values.']],
 'Hash / Tree / Linked.'],
['maps', 'What is printed?', [
  ['null 1 2 null', 1, 'put returns the previous value (null, then 1); get of missing key = null.'],
  ['null null 2 null', 0, 'Second put returns 1.'],
  ['1 2 2 0', 0, 'No.'],
  ['null 1 2 Exception', 0, 'No exception.']],
 'put returns the old value.',
 `Map<String, Integer> m = new HashMap<>();
System.out.print(m.put("a", 1) + " ");
System.out.print(m.put("a", 2) + " ");
System.out.println(m.get("a") + " " + m.get("b"));`],
['maps', 'Which are views of a Map?', [
  ['keySet()', 1, 'Set<K>.'],
  ['values()', 1, 'Collection<V>.'],
  ['entrySet()', 1, 'Set<Map.Entry<K,V>>.'],
  ['indexSet()', 0, 'No such method.']],
 'Three views, backed by the map.'],
['maps', 'How do you count word frequencies?', [
  ['`m.put(w, m.getOrDefault(w, 0) + 1);`', 1, 'Correct.'],
  ['`if (m.containsKey(w)) m.put(w, m.get(w) + 1); else m.put(w, 1);`', 1, 'Correct, longer.'],
  ['`m.add(w);`', 0, 'Map has no add.'],
  ['`m.merge(w, 1, Integer::sum);`', 1, 'Correct, concise.']],
 'Frequency counting pattern.'],
['maps', '`new TreeMap<>(hashMap)` gives…', [
  ['The same entries sorted by key', 1, 'Correct.'],
  ['Keys must be Comparable (or pass a Comparator)', 1, 'Correct.'],
  ['Entries sorted by value', 0, 'By key.'],
  ['A copy; changes don\'t affect the HashMap', 1, 'Correct.']],
 'TreeMap sorts keys.'],
['maps', 'Map keys vs values:', [
  ['Keys need correct equals/hashCode (HashMap)', 1, 'They are stored in a hash set.'],
  ['Values may repeat', 1, 'Eve and Juliet can both like PINK.'],
  ['Values must be unique', 0, 'No.'],
  ['containsValue is usually O(n)', 1, 'It scans all values.']],
 'Keys are a set; values are not.'],
['queues', 'Queue methods that return a special value instead of throwing:', [
  ['offer', 1, 'false if full.'],
  ['poll', 1, 'null if empty.'],
  ['peek', 1, 'null if empty.'],
  ['element', 0, 'Throws NoSuchElementException.']],
 'add/remove/element throw; offer/poll/peek return.'],
['queues', 'What is printed?', [
  ['2 3 [1]', 1, 'push adds to front: [2,1]; offerLast → [2,1,3]; pop → 2; pollLast → 3.'],
  ['1 3 [2]', 0, 'Wrong.'],
  ['3 1 [2]', 0, 'Wrong.'],
  ['2 1 [3]', 0, 'Wrong.']],
 'push/pop work at the front.',
 `Deque<Integer> d = new ArrayDeque<>();
d.push(1); d.push(2); d.offerLast(3);
System.out.println(d.pop() + " " + d.pollLast() + " " + d);`],
['queues', 'Which describe a Queue?', [
  ['FIFO: added at the tail, removed from the head', 1, 'First in, first out.'],
  ['LIFO', 0, 'That is a stack.'],
  ['PriorityQueue removes the smallest element first', 1, 'Natural order or comparator.'],
  ['Used as buffers between threads', 1, 'Producer–consumer.']],
 'Queue = FIFO (PriorityQueue = by priority).'],
['queues', 'Using a Deque as a stack:', [
  ['push adds at the front', 1, 'addFirst.'],
  ['pop removes from the front', 1, 'removeFirst.'],
  ['ArrayDeque is preferred over the old Stack class', 1, 'Correct.'],
  ['pop returns the first element ever pushed', 0, 'LIFO: the last pushed.']],
 'Deque = queue + stack.'],
['queues', 'Evaluating postfix "4 5 + 2 *" with a stack. The result is…', [
  ['18', 1, '4,5 → + → 9; 9,2 → * → 18.'],
  ['14', 0, 'That would be 4 + 5 * 2.'],
  ['22', 0, 'No.'],
  ['The stack holds 18 at the end', 1, 'Correct.']],
 'Push operands, pop two on each operator.'],
['coll-overview', 'Which algorithm methods exist in `Collections`?', [
  ['sort', 1, 'Sorts a List.'],
  ['shuffle', 1, 'Random order.'],
  ['synchronizedList', 1, 'Thread-safe wrapper.'],
  ['parseInt', 0, 'That is Integer.']],
 'Collections = utility algorithms.'],
['coll-overview', '`Arrays.sort(arr)` vs `Collections.sort(list)`:', [
  ['Arrays.sort works on arrays', 1, 'Correct.'],
  ['Collections.sort works on Lists', 1, 'Correct.'],
  ['Both use natural order unless a Comparator is given', 1, 'Correct.'],
  ['Collections.sort works on Sets', 0, 'Sets have no positions to sort.']],
 'Arrays vs Collections utilities.'],
['coll-overview', 'Which statements about `List.of(1, 2, 3)` are true?', [
  ['It returns an unmodifiable list', 1, 'add/remove throw UnsupportedOperationException.'],
  ['It is a static factory method', 1, 'Correct.'],
  ['You can wrap it: `new ArrayList<>(List.of(1,2,3))` to get a modifiable copy', 1, 'Correct.'],
  ['It allows null elements', 0, 'NullPointerException.']],
 'List.of = immutable list.'],
['lists', 'ArrayList growth: which are true?', [
  ['When full, a bigger array is allocated and elements copied', 1, 'Amortised O(1) add at end.'],
  ['ensureCapacity can pre-allocate', 1, 'Correct.'],
  ['trimToSize shrinks the array to the size', 1, 'Correct.'],
  ['The capacity is fixed at creation', 0, 'It grows.']],
 'Dynamic array.'],
['coll-overview', 'Vector, Stack and Hashtable are…', [
  ['Legacy collection classes', 1, 'From before the framework.'],
  ['Synchronized', 1, 'Every method synchronized.'],
  ['Recommended for new code', 0, 'Use ArrayList, ArrayDeque, HashMap / concurrent collections.'],
  ['Still usable', 1, 'They work, just not preferred.']],
 'Legacy synchronized classes.'],
['coll-overview', 'What does `Collection<E>.toArray()` return?', [
  ['An Object[] with the elements', 1, 'Correct.'],
  ['`toArray(new String[0])` returns a String[]', 1, 'Typed version.'],
  ['A List', 0, 'Arrays, not lists.'],
  ['The order follows the iterator order', 1, 'Correct.']],
 'toArray → arrays.'],
['sets', 'Which interfaces does TreeSet implement?', [
  ['Set', 1, 'Correct.'],
  ['SortedSet / NavigableSet', 1, 'Correct.'],
  ['List', 0, 'No.'],
  ['Collection', 1, 'Via Set.']],
 'TreeSet is a sorted set.'],
['lists', 'Which statement about LinkedList.get(i) is true?', [
  ['It traverses nodes from the nearest end', 1, 'O(n).'],
  ['It is O(1)', 0, 'No array.'],
  ['Looping with get(i) over a LinkedList is O(n²)', 1, 'Use an iterator / for-each instead.'],
  ['It throws for every call', 0, 'No.']],
 'Never index-loop a LinkedList.']
]);
