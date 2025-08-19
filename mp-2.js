let para;

document.getElementById("btnsubmit1").onclick = function(){
    para = document.getElementById("btninput1").value;
    document.getElementById("loremp").textContent = `${para}`;
}