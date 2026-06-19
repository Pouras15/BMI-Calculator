const weightInput=document.getElementById("weight");
const heightInput=document.getElementById("height");

const calculateBtn =document.getElementById("calculateBtn");
const resultDisplay =document.getElementById("result");

calculateBtn.addEventListener("click",function(){
    const weight =Number(weightInput.value);
    const height=Number(heightInput.value);
    
    if(weight===0 || height===0){
        alert("Please Enter Weight")
        return;
     }
     

     const BMI=weight/(height*height);

     resultDisplay.textContent = `Your BMI: ${BMI.toFixed(2)}`;
     
});


