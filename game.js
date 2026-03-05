let boxes=document.querySelectorAll(".box");
let btn=document.querySelector("#btn");
let newbtn=document.querySelector("#new-btn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turn0=true;
const winpattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
const resetgame=()=>{
    turn0=true;
    enablesboxes();
    msgcontainer.classList.add("hide");
}
boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        //player 1
   if(turn0){
    box.innerText="0";
    turn0 = false;
   }else{
    //player 2
    box.innerText="X";
    turn0=true;
   }
   box.disabled=true;
   checkwinner();
    });
});
const disableboxes = () =>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enablesboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};
const showWinner= (winner) => {
    msg.innerText=`congratulations , Winner is ${winner} `;
    msgcontainer.classList.remove("hide");
    disableboxes();
}
const checkwinner= () =>{
    for(let pattern of winpattern){
       let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val =boxes[pattern[2]].innerText;
    
    if(pos1val !="" && pos2val !="" && pos3val !=""){
    if(pos1val===pos2val && pos2val===pos3val){
        console.log("winner",pos1val);
        showWinner(pos1val);
    }
}
    }
};
newbtn.addEventListener("click",resetgame);
btn.addEventListener("click",resetgame);