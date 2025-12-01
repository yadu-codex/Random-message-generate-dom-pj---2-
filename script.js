var main = document.querySelector("main")
var btn = document.querySelector("button")
var arr=['p.s I LOVE YOU','I MISS YOU','I M SO IN LOVE WITH YOU','KISS ME']

btn.addEventListener("click",function(){
    var r =Math.floor(Math.random() * arr.length)
    var t =Math.random()*100
    var l =Math.random()*100
    var o = Math.random()*360
    var scl=Math.random()*4

    var c1 = Math.floor(Math.random()*256)
    var c2 = Math.floor(Math.random()*256)
    var c3 = Math.floor(Math.random()*256)

    var h1 = document.createElement("h1")
    h1.style.position = 'absolute'
    h1.style.color = 'white'
    h1.innerHTML = arr[r]
    h1.style.top = t+'%'
    h1.style.left = l+'%'
    h1.style.scale = scl
    h1.style.rotate = o+"deg" 
    h1.style.color= `rgb(${c1},${c2},${c3})`
    main.appendChild(h1)




})