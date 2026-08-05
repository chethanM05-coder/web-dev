let game=[];
let user=[];
let btns=["yellow","red","purple","green"];
let start=false;
let level=0;
let h3=document.querySelector("h3");
let score=0;


document.addEventListener("keypress",function(){
    
    if(start==false){
        console.log("game started");
        start=true;
        levelup();

    }
});
function btnf(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");

    },250);

}

function levelup(){
    user=[];
    level++;
    h3.innerText=level ;
    //random btn
    let ri=Math.floor(Math.random()*3);
    let rc=btns[ri];
    let rbtn=document.querySelector(`.${rc}`);
    console.log(rc);
    game.push(rc);
    console.log(game);


    btnf(rbtn);

    }

function check(x){
    
    if(game[x]==user[x]){
        if(game.length==user.length){
            setTimeout(levelup,1000);
            score=level;
            
        }  

    }
    else{
        h3.innerText=`game over score was ${score}`;
        gamereset();


    }
}


function btnuf(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");

    },250);

}



function btnp(){
    console.log(this);

    let btn=this;
    btnuf(btn);
    let x=btn.getAttribute("id");
    user.push(x);
    check(user.length-1);



};
let allbtns=document.querySelectorAll(".btn");
for(a of allbtns){
    a.addEventListener("click",btnp)};


function gamereset(){
    start=false;
    game=[];
    user=[];
    level=0;

}

