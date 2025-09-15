let boxes = document.querySelectorAll(`.box`)
let resetBtn = document.querySelector(`#reset-button`)
let gameBox = document.querySelector(`.container`)
let resultArea= document.querySelector(`.showResult-container`)
let resultMsg = document.querySelector(`.result-announce`)
let startBtn = document.querySelector(`.startAgain`)
let themeButton = document.querySelector(`theme`)
let turn = true;
let count =0;

let winnerpatterns = [

  [0,1,2],
  [0,3,6],
  [0,4,8],
  [1,4,7],
  [2,5,8],
  [2,4,6],
  [3,4,5],
  [6,7,8],

]

//  300 , 20 

boxes.forEach((box ) => {     // function clickable 

box.addEventListener("click", () => {
   
  console.log(`button clicked`)
  if (turn) {
    box.innerText = 'X'           // print x 
    count++
    turn =!turn
    box.disabled = true
    winnerCheck()

    
  } else { 
     box.innerText = 'O'
     count++
    turn =!turn;
    box.disabled = true
    winnerCheck()
  }
  
}  


)}

);

  let winnerCheck = () => {

    

   for ( let pattern of winnerpatterns){


console.log(boxes[pattern[0]].innerText,boxes[pattern[1]].innerText,boxes[pattern[2]].innerText)
 console.log(pattern[0],pattern[1],pattern[2])

 let pos1 = boxes[pattern[0]].innerText
 let pos2 = boxes[pattern[1]].innerText
 let pos3 = boxes[pattern[2]].innerText

if ( pos1 != "" && pos2 != "" && pos3 !="" )

   if ( pos1 === pos2 && pos2 === pos3){

  console.log(`${pos1} is winner`)
  resultArea.classList.remove(`hide`)
  resultMsg.innerText = `Congratulations  Player "${pos1}" Won!!  press Button To play Again`
    gameBox.classList.add(`hide`)
  disableAll()
    resetGame()
  return}
}

 if (count===9){

  console.log( `its Draw , please try again`)
  resetGame()
  resultMsg.innerText = `Match Draw!!  press Button To play Again`
  resultArea.classList.remove(`hide`)
  gameBox.classList.add(`hide`)
  
}


}





 function disableAll() {

  boxes.forEach( (box) =>
  
    box.disabled = true

  )
  
 }




 


let resetGame = ()=> {


  turn = true; // reset turn
  count = 0;

  boxes.forEach((box) => {

      box.disabled = false
      box.innerText = ""
      
  })

  console.clear()
  resultArea.classList.remove(`hide`)
  gameBox.classList.add(`hide`)
}

let resetGame1 = ()=> {


  turn = true; // reset turn
  count = 0;

  boxes.forEach((box) => {

      box.disabled = false
      box.innerText = ""
      resultMsg.innerText = `Match Reset!!  Press Button To play Again`
  })

  console.clear()
  resultArea.classList.remove(`hide`)
  gameBox.classList.add(`hide`)
}



resetBtn.addEventListener('click',resetGame1)








startBtn.addEventListener("click", () =>{

 resultArea.classList.add(`hide`)
 gameBox.classList.remove(`hide`)


})

let themeBtn = document.querySelector(".theme");

themeBtn.addEventListener("click", () => {
  
  document.body.classList.toggle("theme-dark");
  

});


themeBtn.addEventListener("click", () => {
  themeButton.classList.add("btn-theme-dark")
  

});

