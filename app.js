const boxes=document.querySelectorAll(".box");
const newBtn=document.querySelectorAll(".newBtn");
const resetBtn=document.querySelector(".resetBtn");
const winCls=document.querySelector(".winCls");
const winMsg=document.querySelector("#winMsg");
const container=document.querySelector(".container");
const header=document.querySelector(".header");
const drawCls=document.querySelector(".drawCls");
const drawMsg=document.querySelector("#drawMsg")

let turnO=true;

const winPattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]


let filledBox=0;
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        filledBox++;
        if(turnO)
        {
            box.innerText="O";
            turnO=false;
        }
        else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        checkWinner();
    });
});


const checkWinner =()=>{
    for(let pattern of winPattern)
    {   
        let pos0=boxes[pattern[0]].innerText;
        let pos1=boxes[pattern[1]].innerText;
        let pos2=boxes[pattern[2]].innerText;
        if(pos0!="" && pos1!="" && pos2!="" )
        {
            if(pos0===pos1 && pos1===pos2){
                showWinner(pos0);
                return;
            }
        }
    }
    if(filledBox===9){
        showDraw();        
    }

};


const showWinner= (winner) =>{
    winMsg.innerText=`Congooo!Winner is ${winner}`;
    winCls.classList.remove("hide");
    container.classList.add("hide");
    header.classList.add("head");
    resetBtn.classList.add("hide");
}


const showDraw=()=>{
    drawMsg.innerText="Match Draw"
    drawCls.classList.remove("hide");
    container.classList.add("hide");
    resetBtn.classList.add("hide");
    header.classList.add("head");
}


const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
    filledBox=0;
}


const reset=()=>{
    turnO=true;
    enableBoxes();
}


const newGame=()=>{
    turnO=turnO
    enableBoxes();
    winCls.classList.add("hide");
    container.classList.remove("hide");
    header.classList.remove("head");
    resetBtn.classList.remove("hide");
    drawCls.classList.add("hide");
}

newBtn.forEach((btn)=>{
    btn.addEventListener("click",newGame);
})
resetBtn.addEventListener("click",reset);