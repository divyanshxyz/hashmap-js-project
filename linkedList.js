import Node from "./node.js"

export default class LinkedList {
    #head;
    #tail;

    constructor() {
        this.#head = null;
        this.#tail = null;
    }

    get head() {
        return this.#head;
    }

    set head(newNode) {
        this.#head = newNode;
    }

    get tail() {
        return this.#tail;
    }

    set tail(newNode) {
        this.#tail = newNode;
    }


    append(value) {
        const newNode = new Node(value);
        if (this.head === null && this.tail === null) {
            this.head = newNode;
            this.tail = newNode;
        }
        else {
            this.tail.nextNode = newNode;
            this.tail = newNode;
        }
    }

    prepend(value) {
        const newNode = new Node(value);
        if (this.head === null && this.tail === null) {
            this.head = newNode;
            this.tail = newNode;
        }
        else {
            newNode.nextNode = this.head;
            this.head = newNode;
        }
    }

    size() {
        let count = 0;
        let temp = this.head;
        while (temp !== null) {
            temp = temp.nextNode;
            count++;
        }
        return count;
    }
    getHeadValue() {
        if (!this.head) {
            return undefined;
        }
        return this.head.value;
    }
    getTailValue() {
        if (!this.tail) {
            return undefined;
        }
        return this.tail.value;
    }
    at(index) {
        let temp = this.head;
        while (temp && index) {
            temp = temp.nextNode;
            index--;
        }
        return temp ? temp.value : undefined;
    }
    pop() {
        if (!this.head) {
            return undefined;
        }

        const poppedValue = this.head.value; // popping from front

        this.head = this.head.nextNode;

        if (this.head === null) {
            this.tail = null;
        }

        return poppedValue;
    }

    contains(value) {
        let temp = this.head;
        while (temp) {
            if (temp.value === value) {
                return true;
            }
            temp = temp.nextNode;
        }
        return false;
    }
    findIndex(value) {
        let index = 0;
        let temp = this.head;
        while (temp) {
            if (temp.value === value) {
                return index;
            }
            temp = temp.nextNode;
            index++;
        }
        return -1;
    }
    toString() {
        let temp = this.head;
        let result = ""
        while (temp) {
            result += `( ${temp.value} ) -> `;
            temp = temp.nextNode;
        }
        result += `null`;
        return result;
    }
    insertAt(index, ...values) {
        if (index < 0) {
            throw new Error("RangeError: Range out of bounds");
        }

        if (index === 0) {
            for (let i = values.length - 1; i >= 0; i--) {
                this.prepend(values[i])
            }
            return;
        }

        let temp = this.head;
        for (let i = 0; i < index - 1; i++) {
            if (temp === null || temp.nextNode === null) {
                throw new Error("RangeError: Range out of bounds.");
            }
            temp = temp.nextNode;
        }

        for (let value of values) {
            const newNode = new Node(value);
            newNode.nextNode = temp.nextNode;
            temp.nextNode = newNode;
            if (newNode.nextNode === null)
                this.tail = newNode;
            temp = newNode;
        }
    }
    removeAt(index) {
        if (index < 0 || index >= this.size()) {
            throw new Error("RangeError: Range out of bounds");
        }
        if (index == 0) {
            this.pop();
            return;
        }
        let temp = this.head;
        for (let i = 0; i < index - 1; i++) {
            if (temp === null || temp.nextNode === null) {
                throw new Error("RangeError: Range out of bounds.");
            }
            temp = temp.nextNode;
        }
        temp.nextNode = temp.nextNode.nextNode;
        if (temp.nextNode === null)
            this.tail = temp;
    }
}