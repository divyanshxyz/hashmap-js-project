import LinkedList from "./linkedList.js";


export default class HashMap {
    #loadFactor;
    #capacity;
    #arr = []

    constructor() {
        this.#loadFactor = 0.75;
        this.#capacity = 16;
        for (let i = 0; i < this.capacity; i++) {
            this.arr[i] = null;
        }
    }
    get capacity() {
        return this.#capacity;
    }

    get loadFactor() {
        return this.#loadFactor;
    }
    doubleCapacity() {
        this.#capacity *= 2;
    }

    get arr() {
        return this.#arr;
    }

    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }

        return hashCode;
    }

    _insertNoResize(key, value) {
        const index = this.hash(key) % this.capacity;
        const obj = { key, value };

        if (this.arr[index] === null) {
            const list = new LinkedList();
            list.append(obj);
            this.arr[index] = list;
            return true;
        }

        let temp = this.arr[index].head;
        while (temp !== null) {
            if (temp.value.key === key) {
                temp.value.value = value; // update existing key
                return false;
            }
            temp = temp.nextNode;
        }

        this.arr[index].append(obj); // collision append
        return true;
    }

    increaseCapacity() {
        if (this.length() <= this.capacity * this.loadFactor) return;

        const oldEntries = this.entries();
        this.doubleCapacity();

        // Rebuild buckets for new capacity
        this.#arr = Array(this.capacity).fill(null);

        // Reinsert without triggering nested resize checks
        for (const [key, value] of oldEntries) {
            this._insertNoResize(key, value);
        }
    }

    set(key, value) {
        const addedNewKey = this._insertNoResize(key, value);

        // Only check threshold when a new key was added.
        if (addedNewKey) {
            this.increaseCapacity();
        }
    }

    get(key) {
        const hashCode = this.hash(key);
        const index = hashCode % this.capacity;
        if (this.arr[index] !== null) {
            let temp = this.arr[index].head;
            while (temp != null) {
                if (temp.value.key === key) {
                    return temp.value.value;
                }
                temp = temp.nextNode;
            }
        }
        return null;
    }

    has(key) {
        const hashCode = this.hash(key);
        const index = hashCode % this.capacity;
        if (this.arr[index] !== null) {
            let temp = this.arr[index].head;
            while (temp != null) {
                if (temp.value.key === key) {
                    return true
                }
                temp = temp.nextNode;
            }
        }
        return false;

    }

    remove(key) {
        const hashCode = this.hash(key);
        const index = hashCode % this.capacity;
        if (this.arr[index] !== null) {
            const list = this.arr[index];
            let temp = list.head;
            let count = 0;
            while (temp != null) {
                if (temp.value.key === key) {
                    list.removeAt(count);
                    if (list.head === null && list.tail === null) {
                        this.arr[index] = null;
                    }
                    return true;
                }
                count++;
                temp = temp.nextNode;
            }

        }
        return false;
    }

    length() {
        let count = 0;
        for (let i = 0; i < this.capacity; i++) {
            if (this.arr[i] !== null) {
                let temp = this.arr[i].head;
                while(temp !== null) {
                    count++;
                    temp = temp.nextNode;
                }
            }
        }
        return count;
    }

    clear() {
        for (let i = 0; i < this.capacity; i++) {
            this.arr[i] = null;
        }
    }

    keys() {
        let keyArr = [];
        for (let i = 0; i < this.capacity; i++) {
            if (this.arr[i] !== null) {
                const list = this.arr[i];
                let temp = list.head;
                while (temp !== null) {
                    keyArr.push(temp.value.key);
                    temp = temp.nextNode;
                }
            }
        }
        return keyArr;
    }

    entries() {
        const entryArr = [];
        for (let i = 0; i < this.capacity; i++) {
            if (this.arr[i] !== null) {
                const list = this.arr[i];
                let temp = list.head;
                while (temp !== null) {
                    entryArr.push([temp.value.key, temp.value.value]);
                    temp = temp.nextNode;
                }
            }
        }
        return entryArr;
    }

}