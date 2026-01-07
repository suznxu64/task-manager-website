//Suzanne Xu
"use strict";

//const currentColors = tagColors;
/**
 * This class creates a new dynamicTag class.
 */
class dynamicTag{
    name;
    color;
    tagName;
    constructor(title){
        this.name = title || '';
        this.color;
        this.tag = $("<li></li>");
    }
    /**
    * This method adds a tag from the form to the tagColors array.
    */
    addTag(){
        this.name = $("#addTagForm").find("input[name='tagName']").val();
        this.color = $("#addTagForm").find("input[name='tagColor']").val();
        tagColors[this.name] = this.color;
        localStorage.setItem('SUZY-TAGS', JSON.stringify(tagColors));
    }
    /**
    * This method adds the new tag option to the DOM. Added to tag list and as a radio button when
    * creating a task.
    */
    addToDropdown(){
        const dropdown = $('#currentTags');

        this.tag.append("<button class = 'delete'>x</button>");
        this.tag.append(`<span class='tagName'>${this.name}</span>`);
        this.tag.attr('data-tagName', this.name);
        this.tag.append('<p></p>');
        dropdown.append(this.tag);
        $('#tags').append(`<label><input type='radio' name='tag' value=${this.name}>${this.name}</label>`);
    }
    

}

/**
 * This function updates the tag list with a new tag and adds it to the DOM, using addToDropdown().
 */
function updateTagList(){
    $('#currentTags').empty();
    $('#tags').empty();
    for (const tag in tagColors){
        console.log('happen')
        var tTag = new dynamicTag(tag);
        tTag.addToDropdown();
    }
}

//updates the tag list
updateTagList();

//handler that allows a new tag to be added
$('#addTagButton').on('click', function(){
    const newTag = new dynamicTag();
    newTag.addTag();
    updateTagList();
});

//handler that allows tags to be deleted 
$('#currentTags').on('click', '.delete', function(){
    let tTag = $(this).closest('li').data('tagname');
    delete tagColors[tTag];
    $(this).closest('li').remove();
    localStorage.setItem("SUZY-TAGS", tagColors);
    updateTagList();
});





