import HashMap from "./hashmap.js";

console.log("=== HashMap Function Tests ===\n");

const map = new HashMap();

// Test 1: set() and get()
console.log("Test 1: set() and get()");
map.set('apple', 'red');
map.set('banana', 'yellow');
map.set('carrot', 'orange');
console.log("get('apple'):", map.get('apple')); // 'red'
console.log("get('banana'):", map.get('banana')); // 'yellow'
console.log("get('nonexistent'):", map.get('nonexistent')); // null
console.log();

// Test 2: has()
console.log("Test 2: has()");
console.log("has('apple'):", map.has('apple')); // true
console.log("has('carrot'):", map.has('carrot')); // true
console.log("has('grape'):", map.has('grape')); // false
console.log();

// Test 3: length()
console.log("Test 3: length()");
console.log("Current length:", map.length()); // 3
console.log();

// Test 4: keys()
console.log("Test 4: keys()");
console.log("All keys:", map.keys()); // ['apple', 'banana', 'carrot']
console.log();

// Test 5: entries()
console.log("Test 5: entries()");
console.log("All entries:", map.entries()); // [['apple', 'red'], ['banana', 'yellow'], ['carrot', 'orange']]
console.log();

// Test 6: Update existing key with set()
console.log("Test 6: Update existing key");
map.set('apple', 'green');
console.log("get('apple') after update:", map.get('apple')); // 'green'
console.log("length after update:", map.length()); // still 3 (not added new entry)
console.log();

// Test 7: remove()
console.log("Test 7: remove()");
console.log("Removing 'banana':", map.remove('banana')); // true
console.log("has('banana') after remove:", map.has('banana')); // false
console.log("length after remove:", map.length()); // 2
console.log("Removing nonexistent key:", map.remove('grape')); // false
console.log();

// Test 8: Capacity and Load Factor
console.log("Test 8: Capacity doubling");
console.log("Initial capacity:", map.capacity); // 16
console.log("Load factor:", map.loadFactor); // 0.75
console.log("Current entries:", map.length()); // 2

// Add enough entries to trigger resize (threshold = 16 * 0.75 = 12)
map.set('dog', 'brown');
map.set('elephant', 'gray');
map.set('frog', 'green');
map.set('grape', 'purple');
map.set('hat', 'black');
map.set('ice cream', 'white');
map.set('jacket', 'blue');
map.set('kite', 'pink');
map.set('lion', 'golden');
map.set('moon', 'silver');
map.set('nest', 'brown');

console.log("After adding more entries:");
console.log("Current length:", map.length()); // 12
console.log("Current capacity:", map.capacity); // still 16

map.set('orange', 'orange');
console.log("After 13th entry (should trigger resize):");
console.log("Current length:", map.length()); // 13
console.log("Current capacity:", map.capacity); // 32 (doubled)
console.log();

// Test 9: Verify data integrity after resize
console.log("Test 9: Data integrity after resize");
console.log("get('apple'):", map.get('apple')); // 'green' (updated earlier)
console.log("get('dog'):", map.get('dog')); // 'brown'
console.log("get('lion'):", map.get('lion')); // 'golden'
console.log("All entries after resize:", map.entries());
console.log();

// Test 10: clear()
console.log("Test 10: clear()");
const mapToClear = new HashMap();
mapToClear.set('test1', 'value1');
mapToClear.set('test2', 'value2');
console.log("Before clear - length:", mapToClear.length()); // 2
mapToClear.clear();
console.log("After clear - length:", mapToClear.length()); // 0
console.log("After clear - entries:", mapToClear.entries()); // []
console.log();

console.log("=== All tests completed ===");
