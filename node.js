export default class Node {
  #value;
  #nextNode;

  constructor(value = null, nextNode = null) {
    this.#value = value;
    this.#nextNode = nextNode;
  }

  get value() {
    return this.#value;
  }
  
  set value(value) {
    if (value === undefined) {
      console.log("No value defined. Returning...");
      return;
    }
    this.#value = value; 
  }

  get nextNode() {
    return this.#nextNode;
  }
  
  set nextNode(nextNode) {
    if (nextNode === undefined) {
      console.log("No nextNode defined. Returning...");
      return;
    }
    this.#nextNode = nextNode;
  }
}
