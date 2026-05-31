var h5status = document.querySelector("h5")
var btn = document.querySelector("#friend")
var check = 0
var count =0;
btn.addEventListener("click", () => {
   if(check ==0){
      count++;
   h5status.innerHTML = "Friends"
   h5status.style.color = "green"
   btn.innerHTML = `remove friend`
   check = 1
}else{
    h5status.innerHTML = "Strangers"
   h5status.style.color = "Red"
   btn.innerHTML=`Add friend `
   check = 0
}
})
