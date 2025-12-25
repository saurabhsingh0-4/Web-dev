// const a=[1,2,3,4,5,6];
//  Array .prototype.saurabh=function(){console.log('singh saurabh')};
//  const arr2=[1,3,2,4];
//  arr2.saurabh();
// const ans = arr2.map(a=>a*7);
// console.log(ans);

// const arr=[1,2,3,4,5];
// // create a user prototype
// if(!Array.prototype.myforEach){
//     Array.prototype.myforEach=function(userfunction){
//         const orignalarr=this;
//          for(let i=0;i<orignalarr.length;++i){
//             userfunction(orignalarr[i],i);
//          }
//     };
// }
// // error : .foreach function doesnot exist on arr varaible
// // real signatur ko samjho

// arr.myforEach(function(valve,index){ //similar work of myforeach        and            // no return function above
//     // console.log("value at Index at " + index,"is "+valve,); //print syntex use
//     console.log(`value of Index ${index} is Valve ${valve}`);//print sintex use
// })
// ________________________________________________________________________________________________
/*
  signature of .map
  return new array and itterate all the element and user function
*/ 
// if(!Array.prototype.mymap){
//     Array.prototype.mymap=function(user){
//         const orgarr=this;
//         const result=[];
//         for(let i=0;i<orgarr.length;++i){
//            result[i]= user(orgarr[i],i);
//         }
//         return result;
//     }
// }

// const arr=[1,2,3,4,5];
// const p2=arr.mymap((e)=>e*3);
// const p=arr.mymap((e)=>e*2);
// console.log(p);
// console.log(p2);

// ___________________________________________________________________
/*
 return either true or false 
*/ 

if (!Array.prototype.myfilter) {
    Array.prototype.myfilter = function(userfunction) {
        const original = this;
        const result = [];
        for (let i = 0; i < original.length; ++i) {
            if (userfunction(original[i], i)) {
                result.push(original[i]);
            }
        }
        return result;
    };
}

const arr = [1, 2, 3, 4, 5, 6];
const a = arr.myfilter((e) => e % 3 == 0);
console.log(a); 



