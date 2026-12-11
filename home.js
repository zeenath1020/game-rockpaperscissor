// let Allimg = document.querySelectorAll('.imagecontainer img');
// console.log(Allimg);


// let userChoice;
// let compChoice;


// let userScore = 0;
// let compScore = 0;

// function compChoicefunc() {
//     let arr = ["rock", "paper", "scissor"];
//     let indexarr = Math.floor(Math.random() * 3);
//     console.log(indexarr)
//     compChoice = arr[indexarr]
//     return compChoice;
// }

// function gameimplementation(uchoice) {
//     let cchoice = compChoicefunc();
//     if (uchoice === cchoice) {
//         document.getElementById('btn').innerHTML = 'Game Draw'
//     }
//     else if ((uchoice == 'rock' && cchoice == 'paper') || (uchoice == 'scissor' && cchoice == 'rock') || (uchoice = 'paper' && cchoice == 'scissor')) {
//         document.getElementById('btn').innerHTML = 'Computer Won'
//         compScore++;
//         compscore.innerHTML=compScore;
//     }
//     else if ((cchoice == 'rock' && uchoice == 'paper') || (cchoice == 'scissor' && uchoice == 'rock') || (cchoice = 'paper' && uchoice == 'scissor')) {
//         document.getElementById('btn').innerHTML = 'User Won'
//      userScore++;
//              userScore.innerHTML=userScore;

//     }


// }


// Allimg.forEach((i) => {
//     i.addEventListener('click', () => {
//         userChoice = i.id;
//         gameimplementation(userChoice)

//     })
// })

// // for(let i=0;i<Allimg.length;i++){
// //     Allimg[i].addEventListener('click',()=>{
// //         userChoice=Allimg[i].id
// //     })
// // }


let Allimg=document.querySelectorAll('.imagecontainer img');
console.log(Allimg);


let userChoice;
let compChoice;


let userScore=0;
let compScore=0;

let round;

function compChoicefunc(){
    let arr=["rock","paper","scissor"];
    let indexarr=Math.floor(Math.random()*3);
    compChoice=arr[indexarr];
    return compChoice;
}


function gameimplementation(uchoice){
    compChoice=compChoicefunc();


    // alert(`User selected : ${uchoice} and Computer Selected ${compChoice}`)
    document.getElementById('displaypara').innerHTML=`User selected : ${uchoice} and Computer Selected ${compChoice}`


    if(compChoice===userChoice ){
        btn.innerHTML="Game Draw!!"

    }
    else if(compChoice==='rock' && userChoice==='scissor'){
        btn.innerHTML="Comp Won!!"
        compScore++;
        compscore.innerHTML=compScore;




    }
    else if(compChoice==='scissor' && userChoice==='rock'){
        btn.innerHTML="User Won!!"
        userScore++;
        userscore.innerHTML=userScore;


    }
    else if(compChoice==='paper' && userChoice==='rock'){
        btn.innerHTML="Comp Won!!"
        compScore++;
        compscore.innerHTML=compScore;




    }
    else if(compChoice==='rock' && userChoice==='paper'){
        btn.innerHTML="User Won!!"
        userScore++;
        userscore.innerHTML=userScore;




    }
    else if(compChoice==='scissor' && userChoice==='paper'){
        btn.innerHTML="Comp Won!!"
        compscore++;
        compscore.innerHTML=compScore;




    }
    else if(compChoice==='paper' && userChoice==='scissor'){
        btn.innerHTML="User Won!!"
        userScore++;
        userscore.innerHTML=userScore;




    }
    else{
        btn.innerHTML="Invalid !!"

    }


}


Allimg.forEach((i)=>{
    i.addEventListener('click',()=>{
        userChoice=i.id;
        gameimplementation(userChoice)
       
    })
})
