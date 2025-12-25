const person={
    x:10,
    FirstName:"Saurabh",
    LastName:"Singh",
    Hobhies:["Codeing","Gym"],
    HasGirlFriend:false,
    getFullName:function(){
       return "Saurabh Kumar Singh"; 
    },
    Address:{
        HouseNo:1,
        StreetName:"Manjhi Road",
        Block:"Ekma",
        PostOffice:"Ekma",
        DistricName:"Saran",
        State:"Bihar",
        getCountry:function(){
            return "India";
        },
    }
}
 
console.log(person.Address.getCountry());

const Remote={
    Color:"Red",
    Brand:"Ac",
    Size:"Large",
    Hight:"Medium",
    Weight:"300g",
    turnoff:function(){
        return false;
    },
    turnOn:function(){
        return true;
    },
}
console.log(Remote);  
console.log(Remote.turnOn());
// ____________________________________________________________________________________________
// एक ऑब्जेक्ट cl बनाया गया जिसमें FirstName नाम की प्रॉपर्टी है
let cl = {
    FirstName: "sumit",
}

// LastName में cl ऑब्जेक्ट को असाइन किया गया
// ध्यान दें: यहाँ ऑब्जेक्ट की कॉपी नहीं बनी, सिर्फ उसका रेफरेंस असाइन हुआ
let LastName = cl;

// इस समय LastName और cl दोनों एक ही ऑब्जेक्ट को पॉइंट कर रहे हैं
console.log(LastName); // आउटपुट: { FirstName: 'sumit' }

// अब हम LastName के ज़रिए FirstName की वैल्यू बदल रहे हैं
LastName.FirstName = "singh";

// क्योंकि cl और LastName दोनों एक ही ऑब्जेक्ट को पॉइंट कर रहे हैं,
// इसलिए बदलाव दोनों में दिखेगा
console.log(LastName, cl); 
// आउटपुट: { FirstName: 'singh' } { FirstName: 'singh' }


let p1={
    name:"sumit kumar singh",
}
let p2={
    ...p1, //sperade operator use to copy all properties of p1 // or sallow copy
}
console.log(p1,p2)

let s1={
    house:"hans",
   Address:{
      h:1,
      s:1,
   }
}
let s2={
    ...s1,
}
console.log(s1,s2)

// Convert Object into an String
const s1kastring=JSON.stringify(s1);
console.log(s1kastring);

// Convert String into Object
const s1stringkaobject=JSON.parse(s1kastring);
console.log(s1stringkaobject); 
// ___________________________________________________________________
//  create a copy of the tea object
const personcopy={...person}; //shallow copy
const anothercopy=person; //referance
console.log(anothercopy);
console.log(personcopy);