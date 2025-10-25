const images=["images/gifimg1.jpeg","images/gifimg2.jpeg","images/gifimg3.png","images/gifimg4.jpeg","images/gifimg5.jpeg","images/gifimg6.jpeg","images/gifimg7.jpeg"];
let index=0;
setInterval(()=>{
    index=(index+1)%images.length;
    document.getElementById("galleryImg").src=images[index];
},3000);


const calculate=document.getElementById("calculate");
const reset=document.getElementById("reset")
const weight=document.getElementById("weight");
const height=document.getElementById("height");
const resultScore=document.getElementById("score");
const category=document.getElementById("category");
const indicator=document.getElementById("indicator");
const hunit=document.getElementById("heightUnit");
const wunit=document.getElementById("weightUnit");
calculate.addEventListener('click',()=>{
    calculateScore();
})
reset.addEventListener('click',()=>{
    resetFun();
})

function calculateScore(){
    w=parseFloat(weight.value);
    h=parseFloat(height.value);
    const hu=hunit.value
    const wu=wunit.value
    console.log(hu,wu)
    if(hu=="ft"){
        h=(h*30.48)
    }
    if(wu=="lb"){
        w=w*0.4536
    }
    
    if(w>0 && h>0){
        h=h/100
        console.log(h,w)
        const bmiScore=(w/(h*h)).toFixed(1)
        resultScore.textContent=bmiScore
        showCategory(bmiScore)
        bmiIndicator(bmiScore)
    }
    else{
        alert("Invalid height or weight value!")
    }
}

function showCategory(bmiScore){
     if(bmiScore<18.5){
        resultScore.style.color="blue"
        category.style.color="blue"
        category.textContent="Underweight"
     }else if(bmiScore>=18.5 && bmiScore<=24.9){
        resultScore.style.color="#11e311ff"
        category.style.color="#11e311ff"
        category.textContent="Normal"
     }else if(bmiScore>=25 && bmiScore<=29.9){
        resultScore.style.color="yellow"
        category.style.color="yellow"
        category.textContent="Overweight"
     }else{
        resultScore.style.color="#FF0000"
        category.style.color="#FF0000"
        category.textContent="Obese"
     }
}

function bmiIndicator(bmiScore){
    let firstScore, lastScore
    let firstPer, lastPer
    if(bmiScore<18.5){
        firstScore=0
        lastScore=18.49

        firstPer=0
        lastPer=25
    }else if(bmiScore>=18.5 && bmiScore<=24.9){
        firstScore=18.5
        lastScore=24.9

        firstPer=25
        lastPer=50
    }else if(bmiScore>=25 && bmiScore<=29.9){
        firstScore=25
        lastScore=29.9

        firstPer=50
        lastPer=75
    }else{
        firstScore=30
        lastScore=40

        firstPer=75
        lastPer=100
    }
    const slope=(lastPer-firstPer)/(lastScore-firstScore)
    const intercept=firstPer-slope*firstScore
    const per=Math.min(slope*bmiScore+intercept)
    console.log(per)
    indicator.style.left=per+"%"
}

function resetFun(){
    weight.value=''
    height.value=''
    resultScore.textContent='0'
    resultScore.style.color='white'
    category.textContent="NA"
    category.style.color='white'
    indicator.style.left='0%'
}