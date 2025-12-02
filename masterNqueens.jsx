
//<button id="scoreboard">Reward : { score }🪙</button>
import React, { useState,useCallback,useEffect,useRef} from "react";

let score=0;
function NQueens(props) {




  const [n, setN] = useState(props.size || 4);
  const [board, setBoard] = useState(Array(n).fill(0).map(() => Array(n).fill(0)));
  const [animation,setAnimation]=useState({});


  const[isRunning,setisRunning]=useState(false);
  const[elapsedTime,setelapsedTime]=useState(0);
  
  const intervalIdRef=useRef(null);
  const startTimeRef=useRef(0);
  


useEffect(()=>{
   if(isRunning){
    intervalIdRef.current=setInterval(()=>{
         setelapsedTime(Date.now() - startTimeRef.current)
    },10);
   }
   return () =>{
    clearInterval(intervalIdRef.current)
   }
},
[isRunning]);

function start(){
    setisRunning(true);
    startTimeRef.current=Date.now()-elapsedTime;

}
function togglepauseresume(){
  setisRunning(!isRunning);
  if(!isRunning){
 startTimeRef.current=Date.now()-elapsedTime;
  }
 
}
function reset(){
    setelapsedTime(0);
    setisRunning(false);
    setBoard(Array(n).fill(0).map(()=> Array(n).fill(0)));


}
function formatTime(){
//let hours=Math.floor(elapsedTime/(1000 *60 *60));
let minites=Math.floor(elapsedTime/(1000 *60) % 60);
let seconds=Math.floor(elapsedTime/(1000) % 60);
//let millisec=Math.floor((elapsedTime % 1000)/10);
//hours=String(hours).padStart(2,"0");
minites=String(minites).padStart(2,"0");
seconds=String(seconds).padStart(2,"0");
//millisec=String(millisec).padStart(2,"0");

return `${minites}:${seconds}`;
}












function isSafe(board, row, col) {
  const n = board.length;

  // check same column and same row
  for (let i = 0; i < n; i++) {
    if (board[i][col] === 1 || board[i][col] === 3) return false;
    if (board[row][i] === 1 || board[row][i] === 3) return false;
  }

  // check diagonals
  for (let i = -n; i <= n; i++) {
    if (row + i >= 0 && row + i < n && col + i >= 0 && col + i < n) {
      if (board[row + i][col + i] === 1 || board[row + i][col + i] === 3)
        return false;
    }
    if (row + i >= 0 && row + i < n && col - i >= 0 && col - i < n) {
      if (board[row + i][col - i] === 1 || board[row + i][col - i] === 3)
        return false;
    }
  }

  return true;
}
function markSafeCells(board) {
  const newBoard = board.map((row) => row.map((cell) => (cell === 2 ? 0 : cell)));
  for (let r = 0; r < newBoard.length; r++) {
    for (let c = 0; c < newBoard.length; c++) {
      if (newBoard[r][c] === 0 && isSafe(newBoard, r, c)) {
        newBoard[r][c] = 2; // mark safe
      }
     
    }
  }
  return newBoard;
}
function handlePlaceQueen(row, col) {
  if (!isRunning) {
    alert("Please start the game first!");
    return;
  }
  const newBoard = board.map((r) => [...r]);
  if (newBoard[row][col] === 1 || newBoard[row][col] === 3) {
    newBoard[row][col] = 0; // remove queen
    setAnimation({})
  } else if (isSafe(newBoard, row, col)) {
    // Check if there are any queens in wrong positions
    if (board.some(row => row.includes(3))) {
      alert("Remove the incorrectly placed queen first!");
      return;
    }
    newBoard[row][col] = 1; // place queen
    setAnimation({row,col,type:"correct"});
    setTimeout(()=>setAnimation({}),500)
  } else{
    newBoard[row][col] = 3;
    setAnimation({row,col,type:"wrong"});
    setTimeout(()=>setAnimation({}),500)
  }
  setBoard(markSafeCells(newBoard));
}


 // Check if all queens are placed
  const checkWin = useCallback(() => {
    const newBoard = board.map((r) => [...r]);
    let count = 0;
    for (let r = 0; r < newBoard.length ; r++) {
      for (let c = 0; c < newBoard.length ; c++) {
        if (newBoard[r][c] === 1) count++;
      }
    }
    return count === newBoard.length;
  }, [board]);

  // Auto increase board size on win
  useEffect(() => {
    if (checkWin()) {
       score+=11;
      alert(`Level ${n} completed! Moving to ${n + 1}x${n + 1}`);
      const newN = n + 1;
      setN(newN);
      
      setBoard(Array(newN).fill(0).map(() => Array(newN).fill(0)));
    }
  }, [board,n,checkWin]);

 
 
  // Render the board
  const minBoardwidth=300;
  const maxBoardwidth=600;
  const growperLevel=40;
 const boardsize=Math.min(maxBoardwidth,minBoardwidth + (n-4)*growperLevel);
 const cellsize=Math.floor(boardsize/n);
const cell = Array.from({ length: n * n });
 






return(<> 








<div className="container">


<h1>The NQUEENS Challenge</h1>
<ol>
  
      <li className="rules">No Two Queens can be in the Same <b>Row</b> </li>
  <li className="rules">No Two Queens can be in the Same <b>Column</b></li>
   <li className="rules">No Two Queens can be in the Same <b>Diogonal</b></li>
 

</ol>



  <div className="game-container">
           
      <button id="scoreboard">Points: { score }🪙</button>
<div className="display">
        <button onClick={togglepauseresume}className="BtnStyle">{isRunning ? "Pause":"Resume"}</button>
         <button onClick={reset}className="BtnStyle">Reset</button>
     
          <button className="BtnStyle">{formatTime()} </button>
     </div>
        
          {!isRunning && (
        <div style={{position:'absolute',top:'132%',left:'50%', transform:'translate(-50%,-50%'}}>
          <button onClick={start } className="StartBtn">Lest's start</button>
        </div>)}








    <div
      className="board"
      style={{
        display:"grid",
        gridTemplateColumns:`repeat(${n}, ${cellsize}px)` ,
        gridTemplateRows:`repeat(${n}, ${cellsize}px)` ,
        width:`${cellsize *n}px`,
        height:`${cellsize *n}px`,
       

      }}
    >
      {cell.map((_, i) => {
        const row = Math.floor(i / n);
        const col = i % n;
       const cellValue = board[row][col];
      const animate=animation.row === row && animation.col === col;

        
        
        return (
          
          <div
            key={i}
 className={
              "cell " +
              (cellValue === 0 ? "empty": "") +
              (cellValue === 1 ? "queen " : "") +
              (cellValue === 2 ? "safe " : "") +
              (cellValue === 3 ? "wrong stay": "") +
              (animate? (animation.type ==="correct" ? "correct":"wrong"):"")
            }  
            id="CELL"
            style={{
              width:`${cellsize}px` ,
              height:`${cellsize}px` ,
              
            }}
              onClick={function() { handlePlaceQueen(row, col); }}> 
               {cellValue === 1 ? <span style={{fontSize:"30px",color:"hsla(236, 100%, 91%, 1.00)"}}>♛</span> :"" }
               {cellValue === 3 ? <span style={{fontSize:"30px",color:"hsla(0, 100%, 50%, 1.00)",}}>♛</span> :"" }

              </div>
              ); })}
   </div>
  </div>
  </div>
</>);
};
//
export default NQueens;