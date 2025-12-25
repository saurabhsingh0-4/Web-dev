// defult constructor use bleow the code
const obj1={
    fname:'saurabh',
    lname:'singh',
    getfullname(){
        return `${this.fname} ${this.lname}`;
    }
};
console.log(obj1.getfullname());
// parameterrise constructur below the code
class obj2{
    constructor (fname,lname){
       this.fname=fname;
       this.lname=lname;     
    }
};

const obj3=new obj2('saurabh','singh');
console.log(obj3);