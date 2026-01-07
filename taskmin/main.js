//Suzanne Xu
"use strict";

/**
 * This function creates a new task given the information inputted by the user and adds it to
 * theTaskList as a task.
 */
function addTaskFromFor(){
    const text = $('#taskText').val();
    const priority = $("#taskPriority").val();
    const duedate = $('#taskDueDate').val();
    const tag = $("input[name='tag']:checked").val();
    const completion = false;
    const addTask = {
        text,
        priority,
        duedate,
        tag,
        completion
    }
    theTaskList.addNewTask(addTask);
}

/**
 * The click handlers that connect buttons to their use.
 */
$(document).ready(function(){

    //allows the user to mark a task done
    $('#theTasks').on('click', '.markDone', function(){
        const taskId = $(this).closest('.task').data('taskid');

        const task = theTaskList.getTask(taskId);
        task.toggleDone();
    })

    //allows the user to delete a task
    $('#theTasks').on('click', '.delete', function(){
        const taskId = $(this).closest('.task').data('taskid');
            
        theTaskList.deleteTask(taskId);
    })

    //allows the user to add a task
    $('#addTaskButton').click(addTaskFromFor);

    //saves the tasks on the screen to LocalStorage
    $('#saveLocalButton').on('click', function(){
        theTaskList.save();
    });

    //loads the tasks from LocalStorage
    $('#loadLocalButton').on('click', function(){
        theTaskList.load();
    });

    //sorts the tasks by id number
    $('#sortIdButton').on('click', function(){
        theTaskList.sortById();
    });

    //sorts the tasks by tag
    $('#sortTagButton').on('click', function(){
        theTaskList.sortByTag();
    });

    //sorts the tasks by due date (earlier is more important)
    $('#sortDueDateButton').on('click', function(){
        theTaskList.sortByDueDate();
    });

    //sorts the tasks by priority
    $('#sortPriorityButton').on('click', function(){
        theTaskList.sortByPriority();
    });

    
});