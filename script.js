function runCode(){

let code=document.getElementById("code").value

let output=document.getElementById("output")

try{

let result=eval(code)

output.innerHTML=result

}

catch(e){

output.innerHTML=e

}

}

function showHint(){

let hints=[

"Try using loops",
"Think about arrays",
"Consider using HashMap",
"Check edge cases"

]

let randomHint=hints[Math.floor(Math.random()*hints.length)]

alert("AI Hint: "+randomHint)

}