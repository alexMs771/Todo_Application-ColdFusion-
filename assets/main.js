$(document).ready(function(){
    loadTodos("all");
function renderTodos(data){
    $("#todosContainer").empty();
    var html = "";
    var activeCount = 0;
    for(var i=0;i<data.DATA.length;i++){
        var id = data.DATA[i][0];
        var text = data.DATA[i][1];
        var done = data.DATA[i][2];
        var checked = done == 1 ? "checked" : "";
        var line = done == 1 ? "text-decoration-line-through text-muted" : "";
        html += `
        <link href="assets/style.css" rel="stylesheet">
        <ul class="list-group">
        <li class="list-group-item d-flex justify-content-between align-items-center ">
            <div class="d-flex align-items-center gap-4 text-muted">
                <input class="form-check-input rounded-circle border item me-2 h4" type="checkbox" id="cbtest-19" data-id="${id}" ${checked} style="transform: scale(1.5);height: 1em;">
                <span class="${line} h4 fw-normal todoText" data-id="${id}">
                    ${text}
                </span>
            </div>
            <button class="deleteBtn btn btn-sm" data-id="${id}">✕</button>
        </li>
        </ul>
        `;
    }
    $("#todosContainer").append(html);
    activeCount = data.DATA.filter(item => item[2] == 0).length;
    $("#activeCount").text(`${activeCount} items left`);
        if(data.DATA.some(item => item[2] == 1)){
            $("#clearCbtn").html(`<button class="btn btn-sm clearcom" id="clearCompletedBtn">Clear Completed</button>`);
        } else {
            $("#clearCbtn").empty();
        }
}
function loadTodos(type){
    $.ajax({
        url:"index.cfm?action=main.filter",
        type:"get",
        dataType:"json",
        data:{type:type},
        success:function(res){
            renderTodos(res);
        }
    });
}
$("#paraText").keypress(function(e){
    if(e.which == 13){
        var txt = $("#paraText").val().trim();
        if(txt == "") return;
        $.ajax({
            url:"index.cfm?action=main.save",
            type:"post",
            dataType:"json",
            data:{todo_text:txt},
            success:function(){
            $("#paraText").val("");
                loadTodos("all");
            }
        });
    }
});
$("#checkAll").click(function () {
   if($("input.item:not(:checked)").length > 0) {
       $("input.item:not(:checked)").each(function () {
           $(this).prop("checked", true).trigger("change");
           loadTodos("all");
       });
   } else {
       $("input.item:checked").each(function () {
           $(this).prop("checked", false).trigger("change");
           loadTodos("all");
       });
    }
});

$("#allBtn").click(function(){
    loadTodos("all");
});
$("#activeBtn").click(function(){
    loadTodos("active");
});
$("#completedBtn").click(function(){
    loadTodos("completed");
});
$(document).on("click",".deleteBtn",function(){
    var id = $(this).data("id");
    $.ajax({
        url:"index.cfm?action=main.delete",
        type:"post",
        dataType:"json",
        data:{id:id},
        success:function(){
            loadTodos("all");
        }
    });
});

$(document).on("change",".item",function(){
    var id = $(this).data("id");
    var done = $(this).is(":checked") ? 1 : 0;
    $.ajax({
        url:"index.cfm?action=main.toggle",
        type:"post",
        dataType:"json",
        data:{
            id:id,
            isDone:done
        },
        success:function(){
            loadTodos("all");
        }
    });
});
$("#clearCompletedBtn").click(function(){
    $.ajax({
        url:"index.cfm?action=main.clearCompleted",
        type:"post",
        dataType:"json",
        success:function(){
            loadTodos("all");
        }
    });
});

$(document).on("dblclick","p[id^='todoText']",function(){
    var text = $(this).text().replace(/"/g,"&quot;");
    var id = $(this).attr("id").replace("todoText","");
    var input = `<input type="text" class="editInput"
                 value="${text}" data-id="${id}">`;
    $(this).replaceWith(input);
    $(".editInput").focus();

});

$(document).on("keypress",".editInput",function(e){
    if(e.which == 13){
        var id = $(this).data("id");
        var newText = $(this).val();
        $.ajax({
            url: "index.cfm?action=main.updateInput",
            type: "POST",
            dataType: "json",
            data:{
                id: id,
                todo_text: newText
            },
            success:function(){
                loadTodos("all");
            }
      });
    }
    });
});