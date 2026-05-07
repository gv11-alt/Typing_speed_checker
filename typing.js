const typingText=document.querySelector('.typing-text p')
const input=document.querySelector('.wrapper .input-field')
const time=document.querySelector('.time span b')
const mistakes=document.querySelector('.mistake span')
const wpm=document.querySelector('.wpm span')
const cpm=document.querySelector('.cpm span')
const btn=document.querySelector('button');

// set value
let timer;
let maxTime=60;
let timeLeft=maxTime;
let charIndex=0;
let mistake=0;
let isTyping=false;


function loadParagraph(){
    const paragraph= ["The quick brown fox jumps over the lazy dog. This classic sentence is often used because it contains every letter of the alphabet. Mastering the ability to type it quickly and without error is a great first step. Accuracy is just as important as speed when you are learning to type. Slow down to ensure you are hitting the correct keys, and your speed will naturally increase over time with consistent and deliberate practice.","A journey through the mountains is a breathtaking experience. The crisp air fills your lungs, and the panoramic views stretch for miles in every direction. Each turn on the winding path reveals a new landscape, from dense green forests to rocky peaks that touch the clouds. Listening to the quiet sounds of nature provides a deep sense of peace that is difficult to find in the busy, noisy world of the city.","Modern technology has completely transformed the way we communicate with one another. Just a few decades ago, sending a message across the globe could take weeks. Now, an email or text can arrive in an instant. Smartphones in our pockets give us immediate access to a vast library of information and allow us to connect with friends and family anywhere in the world. This digital revolution continues to evolve.","The local library is more than just a building full of books. It is a vital community hub where people can gather to learn and explore new ideas. From quiet reading corners to computer stations with free internet access, the library offers valuable resources for everyone. Many also host workshops and events, creating a space for neighbors to connect and share their knowledge and diverse creative interests.","Cooking a delicious meal from scratch can be a remarkably rewarding activity. The process of chopping fresh vegetables, combining spices, and watching the ingredients transform over the heat is a form of everyday magic. The aroma that fills the kitchen is often just as delightful as the final taste. Sharing the food you have prepared with others adds another layer of joy to the entire experience, turning a simple dinner into a memory."];
const randomIndex=Math.floor(Math.random()*paragraph.length);
typingText.innerHTML='';
for(const char of paragraph[randomIndex]){
    console.log(char);
    typingText.innerHTML+= `<span>${char}</span>`;
}
typingText.querySelectorAll('span')[0].classList.add('active');
document.addEventListener('keydown',()=>input.focus());
typingText.addEventListener("click",()=>{
    input.focus()})
}

// Handle user Input
function initTyping(){
    const char= typingText.querySelectorAll('span');
    const typedChar= input.value.charAt(charIndex);
    if(charIndex < char.length && timeLeft >0){

        if(!isTyping){
            timer=setInterval(initTime,1000);
            isTyping=true;
        }


        if(char[charIndex].innerText === typedChar){
            char[charIndex].classList.add('correct');
            console.log("correct");
        }
        else{
            mistake++;
            char[charIndex].classList.add('incorrect')
            console.log("incorrect");
        }
        charIndex++;
        char[charIndex].classList.add('active');
        mistakes.innerText = mistake;
        cpm.innerText= charIndex-mistake;
    }
    else{
        clearInterval(timer);
        input.value='';
    }

}
function initTime(){
    if(timeLeft>0){
        timeLeft--;
        time.innerText=timeLeft;
        let wpmVal=Math.round(((charIndex - mistake)/5) /(maxTime - timeLeft)*60);
        wpm.innerText=wpmVal;
    }
    else{
        clearInterval(timer);
    }
}

function reset(){
    loadParagraph();
    clearInterval(timer);
    timeLeft = maxTime;
    time.innerText=timeLeft;
    input.value='';
    charIndex = 0;
    mistake = 0;
    isTyping = false;
    wpm.innerText=0;
    cpm.innerText=0;
    mistakes.innerText=0;
}
input.addEventListener("input",initTyping);
btn.addEventListener("click",reset);
loadParagraph();


