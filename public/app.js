let Inputval = document.getElementById('Inputval')
let time = document.getElementById('time')
let ul = document.getElementById('ul')
let navbar = document.getElementById('navbar')
let menu = document.getElementById('menu')
const getVal = (valArguments)=>{
Inputval.value += valArguments 
}
const Ans = ()=>{
    if(Inputval.value.includes('++') || Inputval.value.includes('--') || Inputval.value.includes('**') || Inputval.value.includes('//')) return Inputval.value = 'Error'
try{
    let Calculate = eval(Inputval.value)
    Inputval.value = Calculate
}catch{
Inputval.value = 'Error'
}
}
const Perctag = ()=>{
let Calculate = Inputval.value / 100
Inputval.value = Calculate
}
const Del = ()=>{
Inputval.value = ""
}
const Ac = ()=>{
Inputval.value = Inputval.value.slice(0, Inputval.value.length-1)
}


setInterval(()=>{
    let dateTime = new Date()
    time.innerHTML = `${dateTime.getHours() % 12} : ${dateTime.getMinutes()} : ${dateTime.getSeconds() < 10 ? '0'+dateTime.getSeconds() : dateTime.getSeconds()}`
},1000)

menu.addEventListener('click' , ()=>{
    ul.classList.toggle('ulsetNav')
    navbar.classList.toggle('setNav')
    console.log('working');
    
})