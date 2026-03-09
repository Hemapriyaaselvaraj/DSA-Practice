class Node{
    constructor(value){
        this.value = value;7
        this.prev = null;
        this.next = null;
    }
}
class Doubly{
    constructor(){
        this.head = null;
        this.tail = null;
    }
    addElement(value){
        let newNode = new Node(value);
        if(!this.head){
            this.head = newNode;
            this.tail = newNode;
        }else{
        this.tail.next = newNode;
        newNode.prev = this.tail;
        this.tail = newNode;

        }
    }
    addElementAtFirst(value){
        let newNode = new Node(value);
        if(!this.head){
            this.head = newNode;
            this.tail = newNode;
        }else{
            this.head.prev = newNode;
            newNode.next = this.head;
            newNode.prev = null;
            this.head = newNode;
        }
    }
    deleteAtFirst(){
        this.head = this.head.next;
        this.head.prev = null;
    }
//     deleteAtFirst(){
//     if(!this.head) return; // empty list

//     if(this.head === this.tail){
//         // only one element
//         this.head = null;
//         this.tail = null;
//     } else {
//         this.head = this.head.next;
//         this.head.prev = null;
//     }
// }
    deleteAtLast(){
        if(!this.head) return;
        if(this.head === this.tail){
            this.head = null;
            this.tail = null;
        }else{
            this.tail = this.tail.prev;
            this.tail.next = null;
        }
     
    }
    deleteAValue(value){
        
        if(this.head.value===value){
            this.head = this.head.next;
            this.head.prev = null;
            return;
        }
        if(this.tail.value === value){
            this.tail = this.tail.prev;
            this.tail.next = null;
            return;
        }
        let current = this.head;

        let prev;
        let next;
        while(current){
            if(current.value === value){
            prev = current.prev;
            next = current.next;
            break;
            }
           current=current.next; 
        }
        prev.next = next;
        next.prev = prev;
    }
    deleteAtSpecificPosition(pos){
        if(!this.head){
            return;
        }
        if(pos == 1 & this.head === this.tail){
            this.head = null;
            this.tail = null;
            return;
        }
        if(pos == 1){
            this.deleteAtFirst();
            return;
        }
        let current = this.head;
        for(let i=1;i<pos;i++){
            current = current.next;
            
        }
        if(current === this.tail){
            this.deleteAtLast();
            return;
        }
        let nextElement = current.next;
        let prevElement = current.prev;
        prevElement.next = nextElement;
        nextElement.prev = prevElement;
        

    }

    // 1.remove duplicates from given linked list
    removeDuplicates(){
        let arr = [];
        let count = 0;
        if(!this.head){
            return;
        }

        if(this.head === this.tail){
            return;
        }

        let pos1 = this.head;
        while(pos1){
            let pos2 = pos1.next;
            while(pos2){
                if(pos2.next === null & pos1.value === pos2.value){
                   this.tail = pos2.prev;
                   this.tail.next = null;
                
                }else if(pos1.value === pos2.value){
                    pos2.prev.next = pos2.next;
                    pos2.next.prev = pos2.prev;
                }
                pos2 = pos2.next;
            }
            pos1 = pos1.next;
        }
    }



    printList(){
        let current = this.head;
        while(current){
            console.log(current.value);
            current = current.next;
        }

    }
}
 
let d1 = new Doubly();
d1.addElement(10);
d1.addElement(20);
d1.addElement(30);
d1.addElement(20);
d1.addElement(30);
d1.addElement(40);
d1.addElement(40);
d1.addElement(40);


d1.removeDuplicates();
// d1.addElementAtFirst(5)
// d1.deleteAtFirst();
// d1.deleteAtLast();
// d1.deleteAValue(30);
// d1.deleteAtSpecificPosition(8)
d1.printList();




// Construction of Singly linked list & Doubly linked list.
// Convert array to a linked list
// Add a node at the end & beginning
// Delete node with the value specified
// Insert a node after & before a node with x data
// Print all elements by order & reverse by order
// Write a program to remove duplicates in a sorted singly linked list



// 1.remove duplicates from given linked list
// 2.-find the second longest word in sentence
// 3.find the longest consecutive repeating characters in string
// 4.Implement binary search and replace target by 0
// 5.Delete kth element from end of linkedlist
// 6.Delete specific node from doubly linked list,
// 7.check middle of linkedlist
// 8.reverse a linked list
// 9.Find prime numbers in an array
// 10.Reverse logic - in doubly linked list
// 11.reverse each word using recursion
// 12.Find the Last Occurrence of an Element in a Sorted Array
// 13.Third largest element in an array
// 14.delete a node function of doubly linked list
// 15.Add an element to the middle of an array,
// 16.insert and delete the1st node of the linked list
// 17.write a function to find if the target number is part of the given array
// 18.delete a node from singly linked list
// 19.remove char from string using recursion
// 20.find last 3 elements of the linkedlist?
// 21.wo pointer- remove nth from last of LL
// 22.reverse an array
// 23.⁠inserting element in beginning
// 24.Search an element using binary search
// 25. ⁠find all words that start with vowel in a string and return them as array
// 26.implement circular linked list
// 27.write a function to check if a target element is present in a 2d array
// 28.write function to convert an obj to string as given below eg:-let obj = { name: "hisham", age: 20} output" name=hisham&age=20"
// 29.First non repeating character in a string
// 30.Remove the middle element from linked list
// 31.Print first 10 element of fibanoci using recursion
// 32.Delete kth element from a LinkedList
// 33.Find minimum and maximum number from an array
// 34.sliding window- buy and sell stock
// 35.palindrome
// 36. remove extra whitespaces between words
// 37.swap first and last nodes of SLL
// 38. PascalCase to snake_case
// 39.remove smallest number from array
// 40.sorted array which contain duplicate values