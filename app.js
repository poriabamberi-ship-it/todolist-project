// ToDo List Project
let toDoInp = document.querySelector('.todo_inp')
let addBtn = document.querySelector('.add_btn')
let list = document.querySelector('.list')


toDoInp.addEventListener('keypress' , (e)=>{
    if(e.key === 'Enter'){
        addTask()
    }
})

addBtn.addEventListener('click' , addTask)


function addTask(){
    let toDoInpValue = toDoInp.value
    toDoInp.value = ''

    if(toDoInpValue.trim() == ''){
        alert('ورودی خالیه!!!')
    }else{
        let myTask = document.createElement('li')
        myTask.className = 'alert alert-light d-flex justify-content-between align-items-center'

        myTask.innerHTML = `
                        <span>${toDoInpValue}</span>
                        <div>
                            <button class="btn btn-success" onclick="doneTask(event)">انجام شده</button>
                            <button class="btn btn-warning" onclick="doingTask(event)">در دست اقدام</button>
                            <button class="btn btn-danger"  onclick="deleteTask(event)">حذف</button>
                        </div>
        `
        
        list.append(myTask)
    }
}

function deleteTask(event){
    let toDoItem = event.target.closest('li')
    toDoItem.remove()
}

function doingTask(event){
    let toDoItem = event.target.closest('li')
    toDoItem.classList.remove('alert-light' , 'alert-success')
    toDoItem.classList.add('alert-warning')

    toDoItem.querySelector('span').classList.remove('text-decoration-line-through')
}

function doneTask(event){
    let toDoItem = event.target.closest('li')
    toDoItem.classList.remove('alert-light' , 'alert-warning')
    toDoItem.classList.add('alert-success')

    toDoItem.querySelector('span').classList.add('text-decoration-line-through')    
}