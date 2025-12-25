let arr=[1,2,3,4,5,6];
// let h=0;
// console.log(arr[h]);

// // Loop 
// for(let i=0;i<arr.length;++i){
//     console.log(arr[i]);
// }
function arrsum(arr){
    let sum=0;
    for(let i=0;i<arr.length;++i){
        sum += arr[i];
    }
    return sum;
}
let res=arrsum(arr);
console.log(res);