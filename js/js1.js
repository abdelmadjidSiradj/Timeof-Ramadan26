
const display = document.getElementById('display')
let timeofRaamadon = new Date(2026,1,18,0,0,0)

let timeNow = new Date()

function showTime(input){
    display.innerHTML = `${input.days} Days : ${input.hours} Hours : ${input.minutes} Minutes : ${input.seconds} Seconds`


}
function endTime(input){
    clearInterval(display)
    display.innerHTML =`"Ramadan Mubarak 🎉"`



}
function startTime(input){
    display = setInterval( updateTime,1000)
    

}
function updateTime(){
    timeNow = new Date()
    let restTime = timeofRaamadon - timeNow

    let days = Math.floor(restTime/(1000*60*60*24))
    let hours = Math.floor((restTime%(1000*60*60*24))/(1000*60*60))
    let minutes = Math.floor((restTime%(1000*60*60))/(1000*60))
    let seconds = Math.floor((restTime%(1000*60))/(1000))
    let time = {days,hours,minutes,seconds}
    showTime(time)
}