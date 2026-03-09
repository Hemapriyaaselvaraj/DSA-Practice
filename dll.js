class Node{
    constructor(value){
        this.value=value;
        this.next=null;
        this.prev=null;
    }
}
class LinkedList{
    constructor(){
        this.head=null;
        this.tail=null;
    }
    addItem(value){
        let newNode = new Node(value);
        if(this.head == null){
            this.head = newNode;
            this.tail = newNode;
        }else{
            this.tail.next = newNode;
            newNode.prev = this.tail;
            this.tail=newNode;
        }
    }
    printList(){
        let current = this.head;
        while(current){
            console.log(current.value);
            current=current.next;
        }
    }
    printReverse(){
        let current=this.tail;
        while(current){
            console.log(current.value);
            current=current.prev;
        }
    }
    insertAtFirst(value){
        let newNode=new Node(value);
        newNode.next=this.head;
        this.head.prev=newNode;
        this.head=newNode;
    }
    insertSpecific(value,place){
        let current = this.head;
        for(let i=1;i<place-1;i++){
            current=current.next;
        }
        let newNode = new Node(value);
        newNode.prev = current;
        newNode.next = current.next;
        current.next = newNode;
        newNode.next.prev = newNode;
    }
    deleteFirst(){
        let current = this.head;
        current = current.next;
        current.prev = null;
        this.head.next = null;
        this.head = current;
    }
    deleteLast(){
        let current = this.tail;
        current=current.prev;
        current.next=null;
        this.tail.prev=null;
        this.tail=current;
    }
    deleteSpecific(place){
        let current = this.head;
        for(let i=1;i<place;i++){
            current=current.next;
        }
        let currentprev=current.prev;
        let currentnext=current.next;
        current.next=null;
        current.prev=null;
        currentprev.next=currentnext;
        currentnext.prev=currentprev;
    }
    deleteSpecificNumber(value){
        let current = this.head;
        let tail = this.tail;
        while(current){
               if(current.value==value){
            let currentprev=current.prev;
            let currentnext=current.next;
            current.next=null;
            current.prev=null;
            currentprev.next=currentnext;
            currentnext.prev=currentprev;
            return;
            }

            current=current.next;
        }
        // for(let i=0;i<tail;i++){
        //     if(current.value==value){
        //     let currentprev=current.prev;
        //     let currentnext=current.next;
        //     current.next=null;
        //     current.prev=null;
        //     currentprev.next=currentnext;
        //     currentnext.prev=currentprev;
        //     return;
        //     }
        //     current=current.next;
        // }
    }
}
let dll = new LinkedList()
dll.addItem(10)
dll.addItem(20)
dll.addItem(30)
dll.addItem(40)
dll.addItem(50)
dll.insertAtFirst(5)
// dll.insertSpecific(25,3)
// dll.deleteFirst()
// dll.deleteLast();
// dll.deleteSpecific(3)
dll.deleteSpecificNumber(30)
dll.printList();

// dll.printReverse()