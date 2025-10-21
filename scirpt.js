/////////////////////////////////////////////////////////////////////
//EXERCICE 1
//////////////////////////////////////////////////////////////////////
// for(let i= 0; i<=10; i++){
//     console.log(i);
// }

// let i = 0;
// while (i <= 10) {
//   console.log(i);
//   i++;
// }

// let i = 0;
// do {
//   console.log(i);
//   i++;
// } while (i <= 10);

/////////////////////////////////////////////////////////////////////
//EXERCICE 2
//////////////////////////////////////////////////////////////////////

// for(let i= 10; i>=0; i--){
//     console.log(i);
// }

// let i = 10;
// while (i >= 0) {
//   console.log(i);
//   i--;
// }

// let i = 11;
// do {
//     i--;
//   console.log(i);
// } while (i >= 1);

/////////////////////////////////////////////////////////////////////
//EXERCICE 3
/////////////////////////////////////////////////////////////////////

// let firstNumber =prompt("choisisser un Nombre")
// let secondNumber =prompt("choisisser un autre Nombre");
// alert("tié un dinausores")
// alert("tié un T-rex")
// alert("tié une fusé")
// alert("tié mon sang")
// let product= firstNumber*secondNumber
// while (product < 240) {
//     alert("product : " + product);
//     secondNumber=product;
//     product=firstNumber*secondNumber;
// }
// alert(product)

/////////////////////////////////////////////////////////////////////
//EXERCICE 4
/////////////////////////////////////////////////////////////////////
// for (
//     let i= 0;
//     i<=100;
//     i++
// ) {
//     let evenOrOdd = i%2==0?"la valeur et pair":"la valeur et impair"
//     for (let j=0; j<i; j++){
//         if(i%j !==0 && j !== i); {
//             console.log(i + " est premier")
//         }

//     }
// }
//EXERCICE 6/////////////////////////////
///////////////////////////////////////

// let language = ["HTML", "CSS", "JavaScript", "Redux", "Node", "MongoDB"];

// for(let i = 0; i < language.length; i++) {
//   console.log(language[i]);
// }

//////////////////////EXERCICE 7//////////////////////////
//////////////////////////////////////////////////////////

// let languages = ["HTML", "CSS", "JavaScript", "Redux", "Node", "MongoDB"];
//  languages.reverse()
// for (let language of languages) {
//   console.log(language);
// }

////////////////////EXERCICE 8////////////////////////////
//////////////////////////////////////////////////////////

// let result=""
// for (let i=0; i <8; i++){
//     result+="*"
//     console.log(result)
// }

////////////////////EXERCICE 9////////////////////////////
//////////////////////////////////////////////////////////
// let rows = Number(prompt("entrer le nombre de lignes"))
// let columns = Number(prompt("entrer le nombre de collones"))
// let chessBoard=""
// for(let i=0; i <rows; i++){ //affichage des 8 lignes
//     for(let j=0; j<columns; j++){// affichage des 8 collones
//         if(i % 2 === 0 ){ // si la ligne est pair
//             chessBoard += j % 2 === 0 ? "#" :" "
            
//         }else{ // si la ligne est impair
//             chessBoard += j % 2 === 0 ? " " :"#"
//         }

//     }
//     chessBoard+='\n'
// }
// console.log(chessBoard)

////////////////////EXERCICE 10////////////////////////////
//////////////////////////////////////////////////////////
let notes = []
while (true){
    let note = Number(prompt("entrer une note"))
    if (!note) break;
    notes.push(note)
}
let sum = 0
for(let note of notes){
    sum += note
}
let average = sum/notes.length
if (average< 10){
    console.log("Malheureusement, vous devez reprendre votre année")
    const badNote = notes.filter(note => note < 10)
    console.log("vous devez rattraper : "+ badNote.length)
} else (
    console.log(`Bravo ! vous êtes admis(e) en classe supérieure avec une moyenne de : ${average.toFixed(2)}`)
)





