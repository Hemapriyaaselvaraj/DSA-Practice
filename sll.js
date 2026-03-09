class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    }
}
class LinkedList{
    constructor(){
        this.head=null;  //like variable declaration
    }
    append(value){
         let newNode = new Node(value)
         if(!this.head){
             this.head = newNode;
             return;
         }
         let current = this.head;
         while(current.next){
             current = current.next;
         }
         current.next = newNode;
    }
    printList(){
        let temp = this.head;
        while(temp){
            console.log(temp.value);
            temp = temp.next;
        }

    }
    findNode(val){
      let temp = this.head;
      while(temp){
        if(temp.value == val){
            console.log(`value found`);
            return;
        }
        temp = temp.next;
      }
    }
    insertFirst(value){
        let newNode = new Node(value);
        newNode.next = this.head;
        this.head = newNode;
    }
    insertSpecific(pos,value){
        let newNode = new Node(value);
        let current = this.head;
        for(let i=1;i<pos-1;i++){
            current = current.next;
        }
        newNode.next = current.next;
        current.next = newNode;
    }
    deleteFirst(){
        this.head = this.head.next;
    }
    deleteLast(){
        let current = this.head;
        let prev;
        while(current.next){
            prev = current;
           current = current.next;
        }
        prev.next = null;
    }
    deleteSpecific(pos){
        let current = this.head;
        for(let i=1;i<pos-1;i++){
            current = current.next;
        }
         let temp = current.next;
         current.next = temp.next;

    }
    findMiddle(){
        let temp = this.head;
        let count = 0;
        while(temp){
            count++;
            temp = temp.next;
        }
        temp = this.head;
         count = count%2===0?count-1:count;
         count = Math.floor(count/2);
        while(count){
            temp=temp.next;
            count--;
        }
        console.log(temp.value)
    }
    // reverse(){
    //     let temp = this.head;
    //     let count = 0;
    //     let last;
    //     let lasthead;
    //     while(temp){
    //         count++;
    //         temp = temp.next;
    //     }
    //     last = temp;
    //     lasthead = temp;
    //     let current;
    //     let prev
    //     for(let i=0; i<count; i++){
    //         temp = this.head;
    //         while(temp){
    //             prev = temp
    //             temp = temp.next
    //         }
    //         last.next = prev;
    //         prev.next = Null;

    //     }
    //     while(lasthead){
    //         console.log(lasthead.value);
    //         lasthead = lasthead.next;
    //     }

    // }
    reverse(){
        let current = this.head;
        let prev=null;
        let next;
        while(current){
            next = current.next;
            prev = next;
            prev.next =current;
            current.next = next.next;
            current=current
        }
    }
}



let ll = new LinkedList();
ll.append(10);
ll.append(20);
ll.append(30);
ll.append(40);
// ll.append(50);
// ll.printList();
// ll.findNode(40);
// ll.insertFirst(1);
// ll.insertSpecific(3,11)
// ll.insertSpecific(5,21)
// ll.deleteLast()
// ll.deleteFirst()
// ll.deleteSpecific(2)
ll.reverse();
// ll.printList();


