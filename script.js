class Node{
    constructor(value){
        this.value = value
        this.next = null
    }

}

class LinkedList{
    constructor(){
        this.head = null
        this.tail = null
        this.size = 0
    }
    append(value){
      const appendNode = new Node(value)
      if(this.head === null) this.head = appendNode
      else{
        let current = this.head;
        
        while(current.next != null){
            current = current.next
            
        }
        current.next = appendNode;
      }
        
    
      
      this.size++
      
    }
    isEmpty(){
        return this.size === 0;
    }
    size(){
        return this.size
    }
    head(){
        return this.head
    }
    tail(){
        return this.tail
    }
    prepend(value){
        
        // declared prependNode to class node
        const node = new Node(value)
        if(this.isEmpty()){
            this.head = node
            this.tail = node
        }
        else{
            node.next = this.head
            this.head = node
            
            
        }
        this.size++
       
    }
    atIndex(index){
       if(index >= this.length || index < 0) return null;

       let currentNode = this.head;
       let currentIndex = 0;


       while(currentIndex !== index){
            currentNode = currentNode.next;
            currentIndex++;

        }
        return currentNode;
        
        
    }
    pop(){
        let tempNode = this.head;
        //let curr = null;
        let prev = null;
        if(this.isEmpty()){
           return undefined;
        }
        if(this.size === 1){
            this.head = null;
            this.tail = null;
            this.size--;
            return this;
        }
        if(tempNode){
            let curr = tempNode.next;
            
            prev = tempNode;
            tempNode = null;
            //console.log(curr);
            console.log(prev);
            //console.log(tempNode);
            this.head = curr;
            
            
            
        }
        
        this.size--
        return this;
        
    }
    contains(value){
        let currentNode = this.head;
        
        if(this.isEmpty()){
            return null;
        }
        if(this.head.value === value){
                
            return true;
        }
        while(currentNode.value !== value){
            
            let nextNode = currentNode.next
            if(nextNode.value === value){
                return true
            }
            else{
                return false;
            }
        }
       
    }
    findIndex(value){
        //returns the index of node
        //if the value cant be found return -1
        // if more than one node has same value return index of first node
        let index = 0;
        let node = this.head;

        while(node){
            if(node.value === value){
                return index;
            }
            node = node.next;
            index++;
        }
        return -1;
        
        
    }
    toString(){
        let node = this.head;

        let str = "";

        while(node){
            str += node.value + "->";
            node = node.next;
        }
        str += "NULL";
        console.log(str);

    }
    
   
        
}

const list = new LinkedList();
const newList = new LinkedList();
list.append(5);
list.append(10); 
newList.prepend(14);
newList.prepend(4);
newList.prepend(8);
newList.prepend(10);
//console.log(list);
console.log(newList);
console.log(newList.size);
console.log(newList.head);
console.log(newList.tail);
console.log(newList.atIndex(2));
//console.log(newList.pop());
console.log(newList.contains(8));
console.log(newList.findIndex(14));
newList.toString();
//console.log(list);