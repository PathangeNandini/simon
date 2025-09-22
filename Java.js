//in console to find data type
/*a=5;
console.log(typeof(a));*/

/*//operation (BODMAS)
a=10;
b=20;
//addition
a+b;
//sub
a-b;
//mul
a*b;
//div
a/b;
//modulo
a%b;
//power
a**b;*/

//let, const, var keyword

//unary operaters
/*a=a+1 or a+=1 or a++;
a=a-1 or a-=1 or a--;*/

//RULES FOR CHOOSING NAMES
//JS IS CASE SENSITIVE

//binary operaters
/*true or false;*/

//strings types
//to find letter in indexes
/*let name='nandini';
console.log(name[1]);*/

//Template literals
/*et a=10;
let b=50;
console.log(`your pay ${a+b} ruppes`)*/

//comparison operators
/*let a=50;
let b=55;
a>b;
a>=b;
a<b;
a<=b;
a==b;
a!=b;
a===b;*/

//conditional statements
//if
/*let a=18;
if(a>=18){
    console.log('you can vote');
}
if(a=18){
    console.log('you have to  vote');
}
if(a<18){
    console.log('you can vote');
}*/
//if-else
/*let a=11;
if(a>=18){
    console.log('you can vote');
}
else{
    console.log('you cannot vote');
}*/
//nested if
/*let a=10;
if(a>20){
    if(a>50){
        console.log('you are old');
    }
    else{
        console.log('you are getting old');
    }
}
else{
    console.log('you are younger');
}*/

//logical operators
/* &&(logical AND)
||(logical OR)
!(logical NOT)
*/

//Switch operator
/*let color='yellow';
switch(color){
    case "red":
        console.log('stop');
        break;
    case "yellow":
        console.log('ready');
        break;
    case "green":
        console.log('go');
        break;
    default:
        console.log('no valid data');
}*/

//alerts and prompts
/*alert("something is wrong");
let a=prompt("please enter your name-");
console.log(a);*/

//String methods
//str.method();
/*msg='         hello';
console.log(msg.trim());
console.log(msg.toUpperCase());
console.log(msg.toLowerCase());
console.log(msg.indexOf('e'));// if item is not found then it shows (-1)
console.log(msg.toUpperCase().trim())//this is called  METHOD CHAINING
str='ilovemymom';
console.log(str.slice(4));
console.log(str.slice(1,5));
console.log(str.slice(-5));
//REPLACE AND REPEAT
console.log(str.replace("love","like")); //second word replace first word
console.log(str.repeat(3)); 
//strings are immutable*/

//Array
/*let names=['nandu','nag','brunda'];
console.log(names);//types of arrays is OBJECST
console.log(names[0][0]);
names.push('rao');//add to end
console.log(names);
names.push('king');
console.log(names);
names.pop();//delete it end and returns it
console.log(names);
names.unshift('krishna');//add at start
console.log(names);
names.shift();//delete at start and returns it
console.log(names);
console.log(names.indexOf('nag'));
console.log(names.includes('rao'));//includes is boolean
console.log(names.includes('king'));
let names2=['NANDU','NAG','RAO','BRUNDA'];
console.log(names.concat(names2));
console.log(names.reverse());
console.log(names2.reverse());
//SLICE
console.log(names.slice());//slice is a copy of an array...changes are temperary
console.log(names.slice(1,3));
console.log(names.slice(2));
console.log(names.slice(-2));
//SPLICE
console.log(names.splice(2));//it is permenent change...this replaces or removes or add elements in place
names.push('mom','dad','one','two','three','four');
console.log(names);
console.log(names.splice(4));
console.log(names);
console.log(names.splice(0,1));
console.log(names);
console.log(names.splice(0,0,'maaaaa','daaaaaaaa','naggggg'));//(first 0 denotes-number, second 0 denotes-no of elements to delete, last strings to add)
console.log(names);
console.log(names.splice(2,0,'addddd','subbbb'));
console.log(names);
//SORTING
console.log(names.sort());
let num=[2,8,4,7,9,6,1,5,3,2];
console.log(num.sort());
let nums=['1','2','3','4','5','6'];
console.log(nums.sort());
let nums2=['31','42','13','4','55','6'];
console.log(nums2.sort());
//ARRAY REFERENCES
//CONST ARRAYS
const a=[1,2,3,4];
console.log(a);
a.push(5);
console.log(a);
//NESTED ARRAY
let b=[[1,2,3],[4,5,6],[7,8,9]];
console.log(b);*/

//for loops
/*for(let i=1; i<=5; i++){
    console.log(i);
}*/

//q: print all odd numbers from 1 to 15
/*for(let i=1;i<=15;i++){
    if(i%2 != 0){
        console.log(i);
    }
}*/
/*for(let i =1; i<=15; i+=2){
    console.log(i);
}
for(let i=15; i>6; i-=2){
    console.log(i);   
}*/

//q: print all even numbers from 2 to 10
/*for(let i=2;i<=10; i+=2){
    console.log(i);
}
for(let i=10;i>=2; i-=2){
    console.log(i);
}*/

//q:mul of 5th table
/*for(let i=5;i<=50;i+=5){
    console.log(i);
}*/

//printing nth table
/*let a=prompt('write your number?')
a=parseInt(a);//convert string into integer
for(let i=a;i<=a*10;i+=a){
    console.log(i);
}*/

//nested for loop
/*for(let i=1; i<=3; i+=1){
    for(let j=1; j<=2;j+=1){
        console.log(j);
    }
}

//while loop
let i=1;
while(i<=10){
    console.log(i);
    i++;
}*/

//q: fav movie finding
/*let fav='moana';
let a=prompt('guess the movie');
while((a!=fav)&&(a!='quit')){
   a=prompt('please try again');
}
if(a==fav){
    console.log('whoaaaaaa!!')
}*/

//BREAK 

//loops with arrays
/*let a=['apple','banana','chocho','mango','watermelon','lichi'];
for(let i =0; i<a.length; i++){
    console.log(i, a[i]);
}
//nested arrays with loops
let b=[[1,2,3],[4,5,6]];
for(let i=0; i<b.length;i++){
    for(let j=0;j<b[i].length;j++){
        console.log(j,b[i][j]);
    }
}
*/

//FOR OF LOOP
//it is used for collections
/*let a=['apple','banana','chocho','mango','watermelon','lichi'];
for(fruit of a){
    console.log(fruit);
}*/
//nested for of loop


//TODO APP

/*let todo=[];
let req=prompt('Enter your request:');
console.log(req);

while(true){
    if(req=="quit"){
        console.log('exiting the todo');
        break;
    }

    if(req=="list"){
        console.log('-------------');
        for(let i=0;i<todo.length; i++) {
            console.log(i,todo[i]);
        }
        console.log("------");
    }
    else if(req =="add"){
        let adding=prompt('add in the list');
        todo.push(adding);
        console.log('task added');
    }
    else if(req =="delete"){
        let deleting=prompt('enter the task index to delete ');
        todo.splice(deleting, 1);
        console.log('task deleted');
    }
    else{
        console.log('wrong attempt');
    }
    req = prompt('Enter your request:');
    
}*/

//OBJECT LITERALS

/*let a={name: 'nandini', age: 19 ,cgpa:9.30, city: 'guntur', rank: [1,2,3]};
const post={username:'nandini', content:'this is my first post',likes:150,reposts:5, tags:['@nandu','@nag']};
//to get their values we can use two properties
console.log(post['username']);
console.log(post.username);
//js automatically convert objects keys into strings
//updating the values
a.name='nagarjuna';//value will be updated..
delete a.rank;//it will delete ranl key and values..*/

//NESTED OBJECTS
/*const friends={
    school:{name:'Likki', years:15},
    college:{name:'ishu',years:7},
    btech:{name:'pragna',years:2}
}
console.log(friends.btech);
console.log(friends.school.name);
//array of objects
const coll =[
    {name:'nandu',grade:'A'},
    {name:'nag',grade:'A+'},
    {name:'bru',grade:'A++'}
];
console.log(coll[0]);
console.log(coll[1].name);*/

//MATH OBJECT
/*Math.PI;//gives pi value
Math.E;//gives e value
Math.abs(-55);//gives absolute value
Math.pow(5,3);//this gives s power 3
Math.floor(6.0001);//gives least value...gives 6
Math.ceil(3.00001);//gives near high score...gives 4
Math.random();//gives random value between 0 to 1 and never generates 1
//converting randam number into integer
let num=Math.random();
num=num*10;
num=Math.floor(num);
num=num+1;*/

//practice question generating randam number between 1 to 100

/*let num=Math.random();
num=Math.floor(num*100)+1;*/

//guess the number game
/*let num=prompt('Enter a max number..');
const guess=Math.floor(Math.random()*num)+1;
let guessnum=prompt(`guess the number between 1 to ${num}`);
while(true){
    if(guessnum=="quit"){
        console.log('exiting the game');
        break;
    }
    else if(guessnum==guess){
        console.log('You won!!!!!!');
        break;
    }
    else{
        guessnum=prompt('failed..please try again');
    }    
}*/ //this method is easy for small numbers but not for large numbers

/*while(true){
    if(guessnum=="quit"){
        console.log('exiting the game');
        break;
    }
    else if(guessnum==guess){
        console.log('You won!!!!!!');
        break;
    }
    else if (guessnum > guess){
        guessnum=prompt('number is greater than guess number..try again');
    }
    else if(guessnum < guess){
        guessnum=prompt('number is lesser than guess number..try again');
    }
    else{
        guessnum=prompt('failed..please try again');
    }
}*/

//FUNCTIONS
/*function print(){
    console.log('nandu');
}
print();

function dice(){
    num=Math.floor(Math.random()*6)+1;
    console.log(num);
}
dice();*/

//FUNCTION WITH ARGUMENTS
/*function arg(name){
    console.log(name);
}
arg('nandu');
function argg(name, age){
    console.log(`${name} age is ${age}`);
}
argg('nandu',19);
function sum(a,b){
    console.log(a+b);
}
sum(15222,148888);
function avg(a,b,c){
    console.log((a+b+c)/3);
}
avg(1,2,3);
function table(a){
    for(let i=1; i<=10;i++){
        console.log(i*a);
    }
}
//table(5);
table(730);*/

//return
/*function sum(a,b){
    return a+b;
}
console.log(sum(2222,345678));
function sum(n){
    summ=0;
    for(let i=1; i<=n;i++){
        summ=summ+i;
    }
    return summ;
}
console.log(sum(10));
let a=['i','am','nandu'];
function concat(a){
    let result='';
    for(let i=0; i<a.length; i++){
        result+=a[i];
    }
    return result;
}*/

//SCOPE
//function scope
//global scope
//block scope
//lexical scope
/*let greet = 'hello';
function changegreet(){
    let greet='namaste';
    console.log(greet);
    function innergreen(){
        console.log(greet);
    }
}
console.log(greet);
changegreet();*/

//FUNCTION EXPRESSIONS(NAMES LESS FUNCTIONS)
/*let sum=function(a,b){
    return a+b;
}
sum(2,4);
//higher order function
function multigreet(func,b){
    for(let i =0; i<b;i++){
        func();
    }
}
let greet= function(){
    console.log('hello');
}
multigreet(greet,3);
//higher order function returns
function oddorevenfactory(request){
    if(request=='odd'){
        return function(n){
            console.log(!(n%2==0));
        }
    }else if(request=='even'){
        return function(n){
            console.log(n%2==0);
        }
    }else{
        console.log('wrong attempt');
    }
}
let request='odd';*/

//METHODS
/*const cal={
    add: function(a,b){
        return a+b;
    },
    sub: function(a,b){
        return a-b;
    },
    mul: function(a,b){
        return a*b;
    }
};*/

//THIS
/*const student={name:'nandu',mat:100,phy:85,che:90,
    average(){
        let avg=(this.mat+this.phy+this.che)/3
        console.log(avg);
    }
}*/

//TRY AND CATCH
 /*console.log("hello");
 console.log("hello");
 try{
    console.log(a);
 } catch{
    console.log('got error...a is not defined');
 }
 console.log("hello2");
 console.log("hello2");
 console.log("hello2");*/

 //miscellaneous topics
 //arrow function
 /*const sum=(a,b)=>{
    console.log(a+b);
 }
 //implicit return arrow function
 const mul=(a,b)=> a*b;
 //set timeout
 console.log("hi there");
 setTimeout(()=>{
    console.log("my name..");
 },4000);//1000ms=1sec
 console.log("welcome to");
 //set interval
 let id=setInterval(()=>{
    console.log("heeeeeeeeeheeee");
 },2000);
 console.log(id);
//to stop interval we have to type
//clearInterval(id);*/

//question
/*let id=setInterval(()=>{
    console.log("hellllllloooooooo");
},2000);
setTimeout(()=>{
    clearInterval(id);
    console.log("clear interval");
},10000);*/

//ARRAY METHODS
//for each
/*let arr=[1,2,3,4,5];//we can create objects also
// let print = function(el){
//     console.log(el);
// };
// arr.forEach(print);
arr.forEach(function(el){
    console.log(el);
});*/

//MAP
/*let arr=[1,2,3,4,5];
let double=arr.map((el)=>{
    return el*el;
});*/

//FILTER
/*let nums=[1,2,3,4,5,6,7,8,9,12];
let even = nums.filter((num)=>(num%2==0));*/

//EVERY(AND)
//[2,4,6].every((el)=>el%2==0);//true
//SOME(OR)
//[2,4,6,1].some((el)=>(el%2==0));//true

//REDUCE
//[1,2,3,4].reduce((res, el)=>(res+el));
//question max value
/*let arr=[1,8,6,4,2,7,3,5,9,12,11];
// let max=-1;
// for(let i=0; i<arr.length;i++){
//     if(max<arr[i]){
//         max=arr[i];
//     }
// }
// console.log(max);
let final=arr.reduce((res,el)=>{
    if(res<el){
       return el;
    }else{
        return res;
    }
});
console.log(final);*/

//pq
//all numbers divisible by 10
/*let arr=[10,20,30,40,50,60];
let ans=arr.every((el)=>el%10==0);
console.log(ans);
//function to find the min num in an array
let marr=[1,5,8,9,7,6,3,2,4];
let final=marr.reduce((res,el)=>{
    if(res<el){
        return res;
    }else{
        return el;
    }
});
console.log(final);*/

//DEFAULT PARAMETERS
//SPREAD(...arr)
//REST
//DESTRUCTURING


//DOM EVENTS
/*let btn = document.querySelector("button");
btn.addEventListener("click",function(){
    let h3= document.querySelector("h3");
    let randomColor=getrandomcolor();
    h3.innerText=randomColor;
    
    let div=document.querySelector("div");
    div.style.backgroundColor=randomColor;
    console.log("color updated");
});
function getrandomcolor(){
    let red=Math.floor(Math.random()*255);
    let green=Math.floor(Math.random()*255);
    let blue=Math.floor(Math.random()*255);

    let color=`rgb(${red},${green},${blue})`;
    return color;

}*/


/*let div = document.querySelector("div");
let ul = document.querySelector("ul");
let lis=document.querySelectorAll("li");
div.addEventListener("click", function (){
    console.log("div was clicked");
});
ul.addEventListener("click", function(event){
    event.stopPropagation();
    console.log("ul was clicked");
});
for(li of lis){
    li.addEventListener("click",function(event){
        event.stopPropagation();
        console.log("li was clicked");
    });
}*/

//MINI PROJECT
/*let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp=document.querySelector("input");
btn.addEventListener("click", function (){
    let item=document.createElement("li");
    item.innerText=inp.value;

    let delbtn=document.createElement("button");
    delbtn.innerText="Delete";
    delbtn.classList.add("delete");
    item.appendChild(delbtn);
    ul.appendChild(item);
    console.log(inp.value);
    inp.value="";
});

ul.addEventListener("click",function(event){
    if(event.target.nodeName=="BUTTON"){
        let listItem=event.target.parentElement;
        listItem.remove();
        console.log("delete");
    }
});*/

// let delbtns=document.querySelectorAll(".delete");
// for(delbtn of delbtns){
//     delbtn.addEventListener("click", function(){
//         let par=this.parentElement;
//         console.log(par);
//         par.remove();
//     });
// }

let gameseq=[];
let userseq=[];

let btns=["yellow","red","purple","green"];

let started=false;
let level=0;
let h2=document.querySelector("h2");
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game is started");
        started=true;

        levelup();
    }
});

function gameflash(btn){

    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function userflash(btn){

    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

function levelup(){
    userseq=[];
    level++;
    h2.innerText=`Level ${level}`;

    let randInx=Math.floor(Math.random()*3);
    let randcolor =btns[randInx];
    let randbtn=document.querySelector(`.${randcolor}`);
    // console.log(randInx);
    // console.log(randcolor);
    // console.log(randbtn);
    gameseq.push(randcolor);
    console.log(gameseq);
    gameflash(randbtn);
}
function checkans(idx){
    //console.log("curr level :",level);
    //let idx=level-1;
    if(userseq[idx]===gameseq[idx]){
     if(userseq.length==gameseq.length){
        setTimeout(levelup,1000);
     }  
    }
    else{
        h2.innerHTML=`game over! your score was <b>${level}</b> <br> press any key to start..`;
        document.querySelector("body").style.backgroundColor="red"; 
        
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white"; 
        },150);
        console.log(`your high score is ${gameseq.length}`);
        reset();
    }
}

function btnpress(){
    //console.log(this);
    let btn=this;
    userflash(btn);
    usercolor=btn.getAttribute("id");
    userseq.push(usercolor);
    checkans(userseq.length-1);
}
let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click", btnpress);
}

function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
}