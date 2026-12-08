function AddValue(value){
 document.getElementById("display").value+=value;
}
function Clearall(){
	document.getElementById("display").value="";
}
function Calculate(){
	let result=eval(document.getElementById("display").value);
	document.getElementById("display").value=result;
	
}
function Name(){
	let name=document.getElementById("call").value;
	if (name){
		alert("Hi  😊  "+name +" 👋 ✋🏻");
	}
	else{
		alert("Please Enter Your Name");
	}
}
function Sub(){
	let display=document.getElementById("display").value;
	let result="";
	for(let i=0;i<display.length-1;i++){
		result+=display[i];
	}

document.getElementById("display").value=result;
}