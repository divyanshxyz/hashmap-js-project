# HashMap Implementation

A complete implementation of a Hash Map (Hash Table) data structure in JavaScript using separate chaining with linked lists for collision resolution.

## Overview

This project implements a fully functional HashMap that dynamically resizes when the load factor threshold is exceeded. The HashMap uses a hash function to compute indices and linked lists to handle collisions through chaining.

## Features

- **Dynamic Capacity Resizing**: Automatically doubles capacity when load factor exceeds 0.75
- **Collision Handling**: Uses separate chaining with linked lists to handle hash collisions
- **Complete API**: Full set of operations including set, get, has, remove, clear, and more
- **Efficient Hash Function**: Prime number-based polynomial hash function for distributing keys
- **Entry Tracking**: Accurately counts total entries (not just occupied buckets)

## Project Structure

```
hashmap-project/
├── hashmap.js      # Main HashMap class implementation
├── linkedList.js   # LinkedList class for collision chains
├── node.js         # Node class for linked list nodes
├── main.js         # Test suite and usage examples
└── README.md       # This file
```

## How It Works

### Hash Function
The HashMap uses a polynomial rolling hash function:
```
hashCode = (primeNumber * hashCode + charCode) % capacity
```

Where:
- `primeNumber = 31` (chosen for good distribution)
- `charCode` = character code of each letter in the key
- `capacity` = current size of the hash table

### Collision Resolution
When two keys hash to the same index, the HashMap uses **separate chaining**:
- Each bucket contains a LinkedList of entries
- Multiple key-value pairs can exist at the same index
- Lookups traverse the linked list to find the exact key

### Dynamic Resizing
- **Load Factor**: 0.75 (threshold at which resize is triggered)
- **Trigger**: When `totalEntries > capacity × loadFactor`
- **Action**: Capacity doubles, and all entries are rehashed into new buckets
- **Optimization**: Uses internal insert to avoid nested resize checks during rehashing

## API Reference

### Constructor
```javascript
const map = new HashMap();
```
Initializes a HashMap with capacity 16 and load factor 0.75.

### Methods

#### `set(key, value)`
Inserts or updates a key-value pair.
```javascript
map.set('apple', 'red');
map.set('apple', 'green'); // Updates existing key
```

#### `get(key)`
Returns the value associated with the key, or `null` if not found.
```javascript
const color = map.get('apple'); // 'green'
const notFound = map.get('banana'); // null
```

#### `has(key)`
Returns `true` if the key exists, `false` otherwise.
```javascript
map.has('apple'); // true
map.has('banana'); // false
```

#### `remove(key)`
Removes a key-value pair and returns `true` if found, `false` otherwise.
```javascript
map.remove('apple'); // true
map.remove('nonexistent'); // false
```

#### `clear()`
Removes all entries from the HashMap.
```javascript
map.clear();
map.length(); // 0
```

#### `length()`
Returns the total number of key-value pairs stored.
```javascript
map.set('a', 1);
map.set('b', 2);
map.length(); // 2
```

#### `keys()`
Returns an array of all keys in the HashMap.
```javascript
map.keys(); // ['a', 'b']
```

#### `entries()`
Returns an array of all [key, value] pairs.
```javascript
map.entries(); // [['a', 1], ['b', 2]]
```

### Properties

#### `capacity`
Returns the current capacity of the HashMap.
```javascript
map.capacity; // 16 (initial)
// After resize:
map.capacity; // 32
```

#### `loadFactor`
Returns the load factor threshold.
```javascript
map.loadFactor; // 0.75
```

## Usage Example

```javascript
import HashMap from "./hashmap.js";

// Create a new HashMap
const map = new HashMap();

// Add entries
map.set('apple', 'red');
map.set('banana', 'yellow');
map.set('carrot', 'orange');

// Retrieve values
console.log(map.get('apple')); // 'red'

// Check if key exists
if (map.has('banana')) {
    console.log('Banana found!');
}

// Update value
map.set('apple', 'green');

// Remove entries
map.remove('banana');

// Get all entries
console.log(map.entries()); // [['apple', 'green'], ['carrot', 'orange']]

// Get length
console.log(map.length()); // 2

// Clear all
map.clear();
```

## Capacity Doubling Example

```javascript
const map = new HashMap();
console.log(map.capacity); // 16
console.log(map.loadFactor); // 0.75
// Threshold: 16 × 0.75 = 12 entries

// Add 12 entries
for (let i = 1; i <= 12; i++) {
    map.set(`key${i}`, `value${i}`);
}

console.log(map.capacity); // Still 16
console.log(map.length()); // 12

// Add the 13th entry - triggers resize
map.set('key13', 'value13');

console.log(map.capacity); // Now 32 (doubled)
console.log(map.length()); // 13
```

## Testing

Run the comprehensive test suite:
```bash
node main.js
```

The test suite includes:
- Basic set/get operations
- Key existence checking (has)
- Entry counting (length)
- Key and entry listing
- Value updates
- Removal operations
- Capacity doubling verification
- Data integrity checks after resize
- Clear operation

## Performance Characteristics

| Operation | Average Case | Worst Case |
|-----------|--------------|-----------|
| set()     | O(1)         | O(n)      |
| get()     | O(1)         | O(n)      |
| has()     | O(1)         | O(n)      |
| remove()  | O(1)         | O(n)      |
| clear()   | O(n)         | O(n)      |
| keys()    | O(n)         | O(n)      |
| entries() | O(n)         | O(n)      |

Average case assumes good hash distribution. Worst case occurs when all keys collide into the same bucket.

## Implementation Details

### Internal Structure
- `#capacity`: Current size of the bucket array
- `#loadFactor`: Threshold ratio (0.75)
- `#arr`: Array of LinkedLists (buckets)

### Key Design Decisions

1. **Separate Chaining**: Chosen over open addressing for simplicity and to avoid clustering
2. **Prime Multiplier**: 31 is a commonly used prime that provides good distribution
3. **Load Factor 0.75**: Balances between memory usage and collision probability
4. **Capacity Doubling**: Standard resizing strategy for dynamic hash tables
5. **Private Fields**: Uses JavaScript private fields (#) for encapsulation

### Rehashing Process
When capacity doubles:
1. All existing entries are collected
2. A new bucket array is allocated with doubled size
3. All entries are reinserted using the updated hash function
4. Old bucket array is discarded

## Edge Cases Handled

- ✅ Adding duplicate keys (updates value)
- ✅ Removing non-existent keys (returns false)
- ✅ Getting non-existent keys (returns null)
- ✅ Operations on empty HashMap
- ✅ Hash collisions (multiple keys in same bucket)
- ✅ Capacity doubling during high insertion rate

## Future Enhancements

- Load factor tuning for different use cases
- Shrinking when load factor becomes too low
- Open addressing as alternative collision strategy
- Custom hash function support
- Iterator interface for entries

## HashSet

A HashSet implementation is also included (`hashset.js`) that works identically to HashMap but stores only unique keys with no associated values.

### HashSet API

#### `set(key)`
Adds a key to the set. If the key already exists, it is not added again.
```javascript
const set = new HashSet();
set.set('apple');
set.set('banana');
set.set('apple'); // Duplicate, not added
```

#### `has(key)`
Returns `true` if the key exists in the set, `false` otherwise.
```javascript
set.has('apple'); // true
set.has('grape'); // false
```

#### `remove(key)`
Removes a key from the set. Returns `true` if removed, `false` if not found.
```javascript
set.remove('apple'); // true
set.remove('orange'); // false
```

#### `keys()`
Returns an array of all keys in the set.
```javascript
set.keys(); // ['apple', 'banana']
```

#### `length()`
Returns the total number of keys in the set.
```javascript
set.length(); // 2
```

#### `clear()`
Removes all keys from the set.
```javascript
set.clear();
set.length(); // 0
```

#### `capacity` and `loadFactor`
Same as HashMap - the set automatically doubles capacity when load factor is exceeded.
```javascript
set.capacity; // 16
set.loadFactor; // 0.75
```

### HashSet Usage Example

```javascript
import HashSet from "./hashset.js";

const colors = new HashSet();

// Add unique colors
colors.set('red');
colors.set('blue');
colors.set('green');
colors.set('red'); // Duplicate, ignored

console.log(colors.length()); // 3
console.log(colors.has('blue')); // true
console.log(colors.keys()); // ['red', 'blue', 'green']

colors.remove('blue');
console.log(colors.has('blue')); // false
```

## File Descriptions

### hashmap.js
Main HashMap class with all public methods and internal resize logic.

### hashset.js
HashSet class - same structure as HashMap but stores only unique keys with no values. Uses separate chaining and dynamic resizing.

### linkedList.js
LinkedList implementation used for separate chaining in both HashMap and HashSet buckets. Supports append, prepend, and removal operations.

### node.js
Simple Node class representing elements in the linked list.

### main.js
Comprehensive test suite demonstrating all HashMap functionality.

---

## Credits
Built as part of **The Odin Project: HashMap Project**.
