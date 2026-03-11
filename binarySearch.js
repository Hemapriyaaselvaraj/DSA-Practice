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


// let shows = ["10:00","10.30","11.30","12:30","14.00","15:00","17.00","18:30","19.00","21:00"]

// here, the question is, these are the flight timings, if user search for timing, if it is exactly available, 
// we should show the flight is avaible. if it not available , i.e if user search for 13.00 , 
// we should should the next nearest timing. if the user search 21.30 , the flight is not avaible aftr 21.00, 
// we should say there is no flight aftr 21.00

let shows = ["10:00","10.30","11.30","12:30","14.00","15:00","17.00","18:30","19.00","21:00"];

function checkAvailableTime(time,shows){
   
    for(let show of shows){
        if(show === time){
            console.log(`Flight is available at this time: ${show}`);
            return;
        }
        if(show>time){
            console.log(`The next flight is at ${show}`)
            return;
        }
    }
    console.log(`No flight is avilable after ${shows[shows.length-1]}`)
    }

    checkAvailableTime("22:00",shows)

