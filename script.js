const ipt = document.querySelector(".ipt");
const btn = document.querySelector(".btn");
const list = document.querySelector(".list");

function New(){
    if(ipt.value === ""){
        return;
    }
    const newItem = document.createElement("li");
    newItem.innerHTML = `
        <input type="checkbox" class="chkbox">
        <label>${ipt.value}</label>
        <button class="dlt">🗑️</button>
    `
    newItem.classList += "item"
    list.append(newItem);
    ipt.value = "";
}

btn.addEventListener("click", New);

ipt.addEventListener("keyup", function(e){
    if(e.key === "Enter"){
        New();
    }
});

list.addEventListener("click", function(e){
    if(e.target.classList.contains("dlt")){
        e.target.parentElement.remove();
    }
});

list.addEventListener("change", function(e){
    if(e.target.classList.contains("chkbox")){
        if(e.target.checked){
            e.target.parentElement.style.textDecoration = "line-through";
            e.target.parentElement.style.color = "gray";
            list.append(e.target.parentElement);
        }
        else{
            e.target.parentElement.style.textDecoration = "none";
            e.target.parentElement.style.color = "black";
            list.prepend(e.target.parentElement);
        }
    }
});