const tiles = document.querySelectorAll('.tile');
const columns = document.querySelectorAll('.column')

tiles.forEach(tile => {
   tile.addEventListener("drag", dragging)
})
tiles.forEach(tile => {
   tile.addEventListener("dragstart", dragStart)
})

columns.forEach(column => {
    column.addEventListener("dragover", dragOver)
    column.addEventListener("dragenter",dragEnter)
    column.addEventListener("dragleave", dragLeave)
    column.addEventListener("drop", dragDrop)
    column.addEventListener("dragend", dragEnd)
})

let beingDragged

function dragStart (e){
    beingDragged = e.target
    console.log("dragging has started on " + beingDragged)
}

function dragging (e){
    console.log(beingDragged.id + " is being dragged")
}

function dragOver (e) {
    e.preventDefault()
    console.log("You are dragging something over " + e.target.classList)
}

function dragEnter (e) {
    console.log("You are entering the space of" + e.target.classList)
}

function dragLeave (e) {
    console.log("You are leaving the space of" + e.target.classList)
}

function dragDrop (e) {
    e.target.append(beingDragged)
    console.log("The drag has ended in " + e.target.classList)
}

function dragEnd (e) {
    console.log("You have left something" + e.target.classList)
}
