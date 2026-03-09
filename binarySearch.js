let arr = [4,6,9,11,15,18,19,24,36];

function binarySearch(arr,target){
let start = 0;
let end = arr.length-1;
while(start<=end){
    let mid = Math.floor((start+end)/2)
    if(arr[mid] == target){
        return mid+1;
    }else if(target<arr[mid]){
        end = mid-1;
    }else{
        start = mid+1;
    }
}
return -1;
}

let res = binarySearch(arr,11)
console.log(res)