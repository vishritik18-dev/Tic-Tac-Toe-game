
let boxes = document.getElementsByClassName("cell");
console.log(boxes);
let temp="X";
let draw=0;

for(let i=0;i<9;i++){
    
    boxes[i].onclick = () => {
    
    if (boxes[i].innerText !== "") {
    return;
    }
    
    console.log("button was clicked");
    boxes[i].innerText =temp;
    boxes[i].style.fontSize = "70px";
    boxes[i].style.fontStyle = "italic";
    boxes[i].style.textShadow = "2px 2px 5px black";
    draw++;    
    check(0,1,2);
    check(3,4,5);
    check(6,7,8);
    check(0,3,6);
    check(1,4,7);
    check(2,5,8);
    check(0,4,8);
    check(2,4,6);
    if(draw===9){
    window.alert("Match is draw.");
    }
    if(temp=="X"){
        temp="O";
    }
    else{
        temp="X";
    }
    
}

}



function check(a,b,c){
    if(boxes[a].innerText==boxes[b].innerText && 
        boxes[b].innerText==boxes[c].innerText && 
        boxes[c].innerText==boxes[a].innerText && boxes[b].innerText!="")
        {
        window.alert(`Congrates ${boxes[b].innerText} won`);
        resetGame();
        draw+=1;
    }
    
    
  
}
function resetGame() {
    for (let i = 0; i < 9; i++) {
        boxes[i].innerText = "";
        boxes[i].style.fontSize = "";
        boxes[i].style.fontStyle = "";
        boxes[i].style.textShadow = "";
    }

    temp = ""; // restart turn
}



box.innerText="";
 
