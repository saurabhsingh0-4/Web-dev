// create a object repersenting type of tea with properties for name,type ,caffen content
const sumit = {
    Name:"Lemon Tea",
    Type:"Green Tea",
    caffen:"Low",
};
console.log(sumit.Type);

// access and print the name add type properties of the tea object
const tea = {
    Name:"Lemon Tea",
    Type:"Green Tea",
    "caffen":"Low",
};
console.log(tea["caffen to"]);

// problem: add new property origin to the tea object
tea.orgin ="chai";
console.log(tea);

// change the caffeine level of the tea object to medium
tea.caffen="Medium";
console.log(tea.caffen);

// remove the type property from the tea object
delete tea.Type;
console.log(tea);

// check if origin of tea propertie or not

console.log("orgin" in tea);

// use for in loop the tea properties print them
for(let key in tea){
    console.log(key + ": " +tea[key]);
    console.log(tea[key]);
}
// create nested object
const object={
    Name : "Saurabh Kumar Singh",
    Age : 18,
    address : {
         vill:"Hansrajpur",
         Po:"Ekma",
    }
}
console.log(object);
console.log(object.address)

