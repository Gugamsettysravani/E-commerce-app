let name1={
    name:"sravani",
    age:27,
    city:"rly kodur"
}
let name2={
    name:"shree",
    age:27,
    city:"rly kodur"
}
let name3={
    name:"sai",
    age:27,
    city:"rly kodur"
}
let printname=function(){
    console.log(this.name+""+this.age+" "+this .city); 
}
 printname.call(name1);
printname.apply(name2);
let bindname=printname.bind(name3);
bindname();