class Node {
  constructor(value) {
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}
class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  append(value) {
    let newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      return;
    }
    this.tail.next = newNode;
    newNode.prev = this.tail;
    this.tail = newNode;
  }

  prepend(value) {
    let newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      return;
    }
    this.head.prev = newNode;
    newNode.next = this.head;
    this.head = newNode;
  }

  printForward() {
    if (!this.head) return;
    let current = this.head;
    while (current) {
      console.log(current.value);
      current = current.next;
    }
  }

  printBackward() {
    if (!this.tail) return;
    let current = this.tail;
    while (current) {
      console.log(current.value);
      current = current.prev;
    }
  }

  size() {
    let count = 0;
    let current = this.head;
    while (current) {
      count++;
      current = current.next;
    }
    return count;
  }

  removeFirst() {
    if (!this.head) return;
    if (this.head === this.tail) {
      this.head === null;
      this.tail === null;
      return;
    }
    this.head = this.head.next;
    this.head.prev = null;
  }

  removeMiddle(value) {
    if (!this.head) return;
    let current = this.head;
    while (current) {
      if (current.value === value) {
        let prev = current.prev;
        let next = current.next;

        prev.next = next;
        next.prev = prev;
        return;
      }
      current = current.next;
    }
  }

  //OR - if we want to delete a value but donno where it is, need to handle edge cases

  removeValue(value) {
    if (!this.head) return;
    if (this.head.value === value) {
      if (this.head === this.tail) {
        this.head = null;
        this.tail = null;
        return;
      }
      this.head = this.head.next;
      this.head.prev = null;
      return;
    }
    let current = this.head;
    while (current) {
      if (current.value === value) {
        let prev = current.prev;
        let next = current.next;
        if (next) {
          prev.next = next;
          next.prev = prev;
        } else {
          this.tail = prev;
          prev.next = null;
        }
        return;
      }
      current = current.next;
    }
  }

  removeLast() {
    if (!this.head) return;
    if (this.head === this.tail) {
      this.head = null;
      this.tail = null;
      return;
    }
    this.tail = this.tail.prev;
    this.tail.next = null;
  }

  findAValue(value) {
    if (!this.head) return;
    let current = this.head;
    while (current) {
      if (current.value === value) {
        return true;
      }
      current = current.next;
    }
    return false;
  }

  insertAtIndex(ind, value) {
    if (index === 0) {
      this.prepend(value);
      return;
    }
    let newNode = new Node(value);
    let current = this.head;

    for (let i = 1; i < ind; i++) {
      current = current.next;
    }
    let next = current.next;

    current.next = newNode;
    newNode.prev = current;

    newNode.next = next;
    next.prev = newNode;
  }

  removeFromIndex(index) {
    if (!this.head) return;
    if (index === 0) {
      this.removeFirst();
      return;
    }
    let current = this.head;
    for (let i = 0; i < index; i++) {
      current = current.next;
    }
    let prev = current.prev;
    let next = current.next;

    if (next) {
      prev.next = next;
      next.prev = prev;
    } else {
      this.tail = prev;
      prev.next = null;
    }
  }

  reverse() {
    if (!this.head) return;
    let current = this.head;
    while (current) {
      let temp = current.next;
      current.next = current.prev;
      current.prev = temp;

      current = temp;
    }
    temp = this.head;
    this.head = this.tail;
    this.tail = temp;
  }

  findMiddleNode() {
    if (!this.head) return;
    let current = this.head;
    let count = 0;
    while (current) {
      count++;
      current = current.next;
    }
    let mid = Math.floor(count / 2);
    current = this.head;
    for (let i = 0; i < mid; i++) {
      current = current.next;
    }
    return current;
  }

  //OR Two pointer method

  findMidNode() {
    if (!this.head) return null;
    let slow = this.head;
    let fast = this.head;
    while (fast && fast.next) {
      slow = slow.next;
      fast = fast.next.next;
    }
    return slow;
  }

  swapFirstLast() {
    if (!this.head || this.head === this.tail) return;

    let temp = this.tail.value;
    this.tail.value = this.head.value;
    this.head.value = temp;
  }

  FindMax() {
    if (!this.head) return;
    let current = this.head;
    let max = current.value;
    while (current) {
      if (current.value > max) {
        max = current.value;
      }
      current = current.next;
    }
    return max;
  }

  FindMin() {
    if (!this.head) return;
    let current = this.head;
    let min = current.value;
    while (current) {
      if (current.value < min) {
        min = current.value;
      }
      current = current.next;
    }
    return min;
  }

  RemoveDupWhileAppend(value) {
    let newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      return;
    }
    let current = this.head;
    while (current) {
      if (current.value === value) {
        return;
      }
      current = current.next;
    }
    this.tail.next = newNode;
    newNode.prev = this.tail;
    this.tail = newNode;
  }

  removeDuplicate() {
    if(!this.head) return;
    let current = this.head;
    let seen = new Set();
    while(current){
        let nextNode = current.next;
        if(seen.has(current.value)){
            let prev = current.prev;
            let next = current.next;

            if(next){
                prev.next = next;
                next.prev = prev;
            }else{
                prev.next = null;
                this.tail = prev;
            }
            }else{
                seen.add(current.value);
            }
            current = nextNode;
        }
    }
  }

