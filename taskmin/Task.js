//Suzanne Xu
"use strict";

/**
 * Creates a new Task class 
 */
class Task{
    taskId;
    text;
    priority;
    duedate;
    tag;
    completion;
    task;
    /**
     * Initializes instance variables
     */
    constructor(description){
        this.taskId = description.taskId;
        this.text = description.text;
        this.priority = description.priority;
        this.duedate = new Date(description.duedate);
        this.tag = description.tag;
        this.completion = description.completion;
        this.task = $("<li class = 'task'></li>"); //initializes the DOM element of a Task object
    }

    /**
     * Method to creates a string representation of the Task object
     */
    toString(){
        return "id: "+ this.getId() + " text: " + this.text + " priority: "+ this.getPriority() + 
        " due date: "+ this.getFormattedDueDate() + " tag: " + this.getTag();
    }
    /**
     * Method to create a string version of the due date.
     */
    getFormattedDueDate(){
        return this.duedate.toDateString();
    }

    /**
     * Method that creates a DOM element with cloning and adds it to the instance variable
     */
    addToDom(destination){
        var copy = $(".template > li").clone();
        copy.find("span.tag").text(this.tag);
        copy.find("span.id").text(this.taskId);
        copy.find("span.due").text(this.getFormattedDueDate());
        copy.find("span.priority").text(this.priority);
        copy.find("p.text").text(this.text);
        copy.removeClass('template');
        copy.className = 'task';

        this.task = copy;
        $(destination).append(this.task);
        $(this.task).attr("data-taskid", this.taskId);
        $(this.task).css('background-color', tagColors[this.tag]);
    }

    /**
     * This method returns the task instance variable that holds the DOM representation of a Task object
     * @return this.task - DOM element of Task object
     */
    getDomElt(){
        return this.task;
    }

    /**
     * This method returns whether the Task is completed or not
     * @return this.completion - boolean on whether the task is completed or not
     */
    isDone(){
        return this.completion;
    }

    /**
     * This method returns the id.
     * @return this.taskId - id of task
     */
    getId(){
        return this.taskId;
    }

    /**
     * This method sets the id number.
     * @param {int} id
     */
    setId(id){
        this.taskId = id;
    }

    /**
     * This method toggles whether the task is completed or not.
     */
    toggleDone(){
        if (this.completion){
            this.completion = false;
            $(this.getDomElt()).removeClass("done");
        }
        else{
            this.completion = true;
            $(this.getDomElt()).addClass("done");
        }
    }
     /**
     * This method deletes the associated DOM element.
     */
    delete(){
        this.task.remove();
    }

    /**
     * This method returns the due date
     * @return this.duedate - Due date of the task
     */
    getDueDate(){
        return this.duedate;
    }
    /**
     * This method returns the tag.
     * @return this.tag - the tag of the task
     */
    getTag(){
        return this.tag;
    }
    /**
     * This method returns the priority.
     * @return this.priority - the priority of the task
     */
    getPriority(){
        return this.priority;
    }
}