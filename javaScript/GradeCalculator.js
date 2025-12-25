function GradeCalculator(score){
if(score>=90){
    return 'A';
}
else if(score>=80 ){
    return "B"; 
}
else if(score>=70){
    return "C"
}
else{
    return "D";
}
}
let ans=GradeCalculator(60);
console.log(ans);