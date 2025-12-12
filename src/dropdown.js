import "./styles.css";

const select = document.querySelector("select")
const selectBtns = document.querySelectorAll(".selectBtns")

function toggleVisibility(event){

    if (event.target.parentElement.querySelector("select").classList.contains("hidden"))
    {
    event.target.parentElement.querySelector("select").classList.remove("hidden")
    }
    else 
        {
        event.target.parentElement.querySelector("select").classList.add("hidden")
        }

}

export function selectVisibility(){
selectBtns.forEach((selectBtn) => {
    selectBtn.addEventListener("click", toggleVisibility)
})
}