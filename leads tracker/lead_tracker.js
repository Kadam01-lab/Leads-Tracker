let myLeads = []

const inputEl = document.getElementById("input-el")
const saveBtn = document.getElementById("save-btn")
const saveTab = document.getElementById("tab-btn")
const deleteBtn = document.getElementById("delete-btn")
const olEL = document.getElementById("ol-el")
const leadsFromLocalStorage = JSON.parse( localStorage.getItem("myLeads"))



if (leadsFromLocalStorage){
    myLeads = leadsFromLocalStorage
    renderleads(myLeads)
} 


function renderleads(leads){
    // let listItems = "<li><a target='_blank' href=" +"'"+ inputEl.value +"' >" + inputEl.value + "</a></li>"
    let listItems = ""
    for (let i = 0; i < leads.length; i++){
        listItems += `
            <li>
                <a target= '_blank' href='${leads[i]}'>
                    ${leads[i]}
                </a>
            </li>
        `
    }
          
    olEL.innerHTML = listItems
}


deleteBtn.addEventListener("dblclick", function(){
    localStorage.clear()
    myLeads = []
    renderleads(myLeads)
})


saveBtn.addEventListener("click", function() {
    myLeads.push(inputEl.value)
    inputEl.value = ""
    localStorage.setItem("myLeads", JSON.stringify(myLeads))    
    renderleads(myLeads)

})  

saveTab.addEventListener("click", function(){
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs){
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads)) 
        renderleads(myLeads)
    })
})

/// another way of rendering
// let li = document.createElement("li") -----anather way of doing it
        // li.textContent = myLeads[i] 
        // ulEL.append(li)