let Inputval = document.getElementById('Inputval')
let time = document.getElementById('time')
let ul = document.getElementById('ul')
let navbar = document.getElementById('navbar')
let menu = document.getElementById('menu')
let opens = document.getElementById('open')
let closes = document.getElementById('close')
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


// start log function


function loged(){
    let ans  = Math.log(Inputval.value)
    Inputval.value = ans.toFixed('13')
}
// start PI function
function PI(){
    let ans  = Inputval.value * Math.PI
    Inputval.value = ans.toFixed('13')
}

// start Squre function

function xSqure(){
    let ans  = Inputval.value * Inputval.value
    Inputval.value = ans
}
// start Cube function

function xCube(){
    let ans  = Inputval.value * Inputval.value * Inputval.value
    Inputval.value = ans
}

// start Sin function

function sin(){
 let de = +Inputval.value
    let ra  = de * (Math.PI / 180)
    let ans = Math.sin(ra)
    Inputval.value = ans.toFixed('13')
}

// start Cos function
function cos(){
 let de = +Inputval.value
    let ra  = de * (Math.PI / 180)
    let ans = Math.cos(ra)
    Inputval.value = ans.toFixed('13')
}

// start Tan function

function tan(){
 let de = +Inputval.value
    let ra  = de * (Math.PI / 180)
    let ans = Math.tan(ra)
    Inputval.value = ans.toFixed('13')
}

// start eX function

function eX(){
    let ans = Math.exp(Inputval.value)
    Inputval.value = ans.toFixed('8')
}
// start 1/x function

function xFind(){
    let ans = 1 / Inputval.value
    Inputval.value = ans.toFixed('13')
}
// start sinMinus function

function sinMinus(){
     let de = +Inputval.value
    let ra  = de * (Math.PI / 180)
    let ans = Math.asin(ra)
    Inputval.value = ans.toFixed('13')

}
// start cosMinus function

function cosMinus(){
     let de = +Inputval.value
    let ra  = de * (Math.PI / 180)
    let ans = Math.acos(ra)
    Inputval.value = ans.toFixed('13')

}
// start tanMinus function

function tanMinus(){
     let de = +Inputval.value
    let ra  = de * (Math.PI / 180)
    let ans = Math.atan(ra)
    Inputval.value = ans.toFixed('13')

}
// start plusMinus function

function plusMinus(){
    let ans = (-Inputval.value).toFixed('13')
    Inputval.value = ans

}
// start roots function

function roots(){
    let ans = Math.sqrt(Inputval.value).toFixed('0')
    Inputval.value = ans

}
opens.addEventListener('click' , ()=> getVal("("))
closes.addEventListener('click' , ()=> getVal(")"))