//Suzanne Xu
"use strict";

/**
 * Creates a new TaskList class.
 */
class TaskList{
    key;
    dElement;
    taskArray;
    counter;
    /**
     * Initializes instance variables
     */
    constructor(key, dElement){
        this.key = key;
        this.dElement = dElement;
        this.taskArray = [];
        this.counter = 101;
    }
    /**
     * Method to creates a new task given the description (dictionary), adds it to the tasklist, and adds
     * a DOM element corresponding to the list.
     * @return newTask - new task object
     */
    addNewTask(description){
        var newTask = new Task(description);
        newTask.setId(this.counter++);
        newTask.addToDom(this.dElement);
        this.taskArray.push(newTask);
        return newTask;
    }
    /**
     * Method to that re-creates a Task object (from dictionary saved in LocalStorage), adds it to tasklist,
     * and adds it to the DOM element corresponding with the list.
     * @return newTask - new task object
     */
    addSavedTask(description){
        var savedTask = new Task(description);
        this.taskArray.push(savedTask);
        savedTask.addToDom(this.dElement);
        return savedTask;
    }
    /**
     * This method returns the Task object with the given id.
     * @param {int} tid - the id of the Task object that the method is finding
     * @return specificTask - the task of the given id
     */
    getTask(tid){
        var specificTask = this.taskArray.find(specificTask => specificTask.taskId === tid);
        return specificTask;
    }

    /**
     * This method deletes the Task object of the given id.
     */
    deleteTask(tid){
        var deleteTask = this.taskArray.find(specificTask => specificTask.taskId === tid);
        var deleteId = deleteTask.getId();

        deleteTask.delete();
        const index = this.taskArray.findIndex(task => task.taskId === deleteId);
        this.taskArray.splice(index, 1);
    }

    /**
     * This method saves the current list to localStorage along with other information, like the task counter.
     */
    save(){
        const taskItems = this.taskArray.map(function(task) {
            return {
                taskId: task.taskId,
                text: task.text,
                priority: task.priority,
                duedate: task.duedate,
                tag: task.tag,
                completion: task.completion
            }
        })
        localStorage.setItem(this.key, JSON.stringify(taskItems));
    }

    /**
     * This method clears the DOM element and re-displays all of the tasks.
     */
    refresh(){
        $(this.dElement).empty();
        this.taskArray.forEach(task => {  
            if (task.completion) {
                task.addToDom(this.dElement);
                $(task.getDomElt()).addClass("done");
            }  
            else{
                task.addToDom(this.dElement);
            }
        });
    }

    /**
     * This method loads the list of task descriptions from the local storage and adds them to the tasklist,
     * replacing any previous list.
     */
    load(){
        this.taskArray = [];
        const saveTask = localStorage.getItem(this.key);
        const sTask = JSON.parse(saveTask);
        this.counter = sTask.counter;
        sTask.forEach(taskArray => {this.addSavedTask(taskArray)});
        this.refresh();
    }

    /**
     * This method sorts the list by id and updates the page.
     */
    sortById(){
        this.taskArray.sort(function(task1, task2){
            return task1.taskId - task2.taskId;
        });
        this.refresh();
    }
    /**
     * This method sorts the list by due date and updates the page.
     */
    sortByDueDate(){
        this.taskArray.sort(function(task1, task2){
            return task1.duedate - task2.duedate;
        })
        this.refresh();
    }
    /**
     * This method sorts the list by tag and updates the page.
     */
    sortByTag(){
        this.taskArray.sort(function(task1, task2){
            if (task1.tag === "work" && task2.tag === "personal"){
                return -1;
            }
            if (task1.tag === "personal" && task2.tag === "work"){
                return 1;
            }
            else{
                return 0;
            }
        });
        this.refresh();
    }
    /**
     * This method sorts the list by priority and updates the page.
     */
    sortByPriority(){
        var priorityOrder = {high: 3, medium: 2, low: 1};
        this.taskArray.sort(function(task1, task2){
            return priorityOrder[task2.priority] - priorityOrder[task1.priority];
        });
        this.refresh();
    }
    /**
     * This method prints the TaskList in a string format.
     * @return taskStrings - all Tasks in string format.
     */
    print(){
        const taskStrings = this.taskArray.map(task => task.toString());
        return taskStrings;
    }
}

//creates a instance of a TaskList object
var theTaskList = new TaskList('SUZY', '#theTasks');

