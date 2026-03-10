class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}
class SingleLinkedList {
  constructor() {
    this.head = null;
  }

  append(value) {
    let newNode = new Node(value);
    if (this.head === null) {
      this.head = newNode;
      return;
    }
    let current = this.head;
    while (current.next != null) {
      current = current.next;
    }
    current.next = newNode;
  }

  prepend(value) {
    let newNode = new Node(value);
    newNode.next = this.head;
    this.head = newNode;
  }

  insertSpecificPos(pos, value) {
    let newNode = new Node(value);
    let current = this.head;
    if (!this.head) {
      return;
    }
    if (pos === 1) {
      newNode.next = this.head;
      this.head = newNode;
      return;
    }
    for (let i = 1; i < pos - 1 && current; i++) {
      current = current.next;
    }
    if (current) {
      newNode.next = current.next;
      current.next = newNode;
    }
  }

  size() {
    if (!this.head) {
      console.log("List is empty");
      return;
    }
    let current = this.head;
    let count = 0;
    while (current) {
      count++;
      current = current.next;
    }
    return count;
  }

  searchByValue(value) {
    let current = this.head;
    let position = 1;
    while (current) {
      if (current.value === value) {
        return position;
      }
      current = current.next;
      position++;
    }
    return -1;
  }

  deleteFirst() {
    if (!this.head) {
      return;
    }
    this.head = this.head.next;
  }

  deleteLast() {
    if (!this.head) {
      return;
    }
    if (!this.head.next) {
      this.head = null;
      return;
    }
    let current = this.head;
    while (current.next.next != null) {
      current = current.next;
    }
    current.next = null;
  }

  deleteByValue(value) {
    if (!this.head) {
      return;
    }
    if (this.head.value === value) {
      this.head = this.head.next;
      return;
    }
    let current = this.head;
    while (current.next) {
      if (current.next.value === value) {
        current.next = current.next.next;
        return;
      }
      current = current.next;
    }
  }

  deleteSpecPos(pos) {
    if (!this.head) {
      return;
    }
    if (pos === 1) {
      this.head = this.head.next;
      return;
    }
    let current = this.head;
    for (let i = 1; i < pos - 1 && current; i++) {
      current = current.next;
    }
    if (current && current.next) {
      current.next = current.next.next;
    }
  }

  findMiddle() {
    let count = 0;
    let current = this.head;
    if (!this.head) {
      return;
    }
    while (current) {
      count++;
      current = current.next;
    }
    current = this.head;
    for (let i = 1; i <= Math.floor(count / 2); i++) {
      current = current.next;
    }
    return current;
  }

  //OR

  findMid() {
    let slow = this.head;
    let fast = this.head;

    while (fast && fast.next) {
      slow = slow.next;
      fast = fast.next.next;
    }
    return slow;
  }

  reverseList() {
    if (!this.head) {
      return;
    }
    let prev = null;
    let current = this.head;
    while (current) {
      let next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }
    this.head = prev;
  }

  arrayToLL(arr) {
    for (let val of arr) {
      let newNode = new Node(val);
      if (!this.head) {
        this.head = newNode;
      } else {
        let current = this.head;
        while (current.next) {
          current = current.next;
        }
        current.next = newNode;
      }
    }
  }

  LLtoArr() {
    let arr = [];
    if (!this.head) {
      return [];
    }
    let current = this.head;
    while (current) {
      arr.push(current.value);
      current = current.next;
    }
    return arr;
  }

  sumOfAll() {
    let sum = 0;
    if (!this.head) {
      return;
    }
    let current = this.head;
    while (current) {
      sum += current.value;
      current = current.next;
    }
    return sum;
  }

  sumOfEven() {
    let sum = 0;
    if (!this.head) {
      return 0;
    }
    let current = this.head;
    while (current) {
      if (current.value % 2 === 0) {
        sum += current.value;
      }
      current = current.next;
    }
    return sum;
  }

  removeEven() {
    if (!this.head) {
      return;
    }
    while (this.head && this.head.value % 2 === 0) {
      this.head = this.head.next;
    }
    let current = this.head;
    while (current && current.next) {
      if (current.next.value % 2 === 0) {
        current.next = current.next.next;
      } else {
        current = current.next;
      }
    }
  }

  removeDuplicate() {
    if (!this.head) return;
    let seen = new Set();
    let current = this.head;
    seen.add(current.value);

    while (current.next) {
      if  (seen.has(current.next.value)) {
        current.next = current.next.next;
      } else {
        seen.add(current.next.value);
        current = current.next;
      }
    }
  }

  detectCycle(){
    if(!this.head) return;
    let slow = this.head;
    let fast = this.head;
    while(fast && fast.next){
      slow = slow.next;
      fast = fast.next.next;
      if(slow === fast){
        return true;
      }
    }
    return false;
  }

  removeNthFromStart(n){
    if(!this.head) return;
    if(n===1){
      this.head = this.head.next;
      return;
    }
    let current = this.head;
    for(let i=1;i<n-1;i++){
      current=current.next;
    }
    current.next = current.next.next;
  }

  removeNthFromEnd(n){
    if(!this.head) return;
    let count = 0;
    let current = this.head;
    while(current){
      count++;
      current=current.next;
    }
    if(n===count){
      this.head = this.head.next;
      return;
    }
    current=this.head;
    let pos = count-n;
    for(let i=1;i<pos;i++){
      current=current.next;
    }
    current.next=current.next.next;
  }
 
  printList() {
    let current = this.head;
    while (current) {
      console.log(current.value);
      current = current.next;
    }
  }
}
let sl = new SingleLinkedList();
sl.append(10);
sl.append(20);
sl.append(30);
sl.append(40);
sl.append(50);
sl.prepend(5);
sl.printList();


//remove nth from end
