<!DOCTYPE html>
<html>
<head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Todo_App</title>
    <link rel="stylesheet"  href="assets/style.css">
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
    <script src="assets/main.js"></script>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css">
</head>
<cfoutput>
    <cfset todosList = rc.todos>
</cfoutput>
<body class="mb-2 container">
    <div class="container">
        <div class="text-center head">todos</div><br>
            <div class="shadow text-center w-75 mx-auto bg-white bigContainer">
                <div class="d-flex align-items-flex-start gap-4 w-100 text-decoration-none font-italic form-control-lg newone" autofocus>
                    <button class="btn btn-sm" type="button" id="checkAll"><svg xmlns="http://www.w3.org/2000/svg" height="38px" viewBox="0 -960 960 960" width="40px" fill="#999999"><path d="M480-344 240-584l43-43 197 197 197-197 43 43-240 240Z"/></svg></button>
                    <input type="text" name="paraText" id="paraText" class="inputbox" placeholder="What needs to be done?" autofocus><br>
                </div>
            </div>
        <div class="text-center w-75 mx-auto bg-white layer">
            <cfset isDone = todosList.isDone>
            <ul class="list-group" id="todosContainer">
                <cfoutput query="todosList">
                    <div id="todoContainer">
                        <li class="list-group-item d-flex justify-content-between align-items-center">
                            <div class="d-flex align-items-center gap-4 text-muted">
                                <input class="form-check-input rounded-circle border item me-2 h4" type="checkbox" id="" data-id="#todosList.id#" style="transform: scale(1.5);height: 1em;" <cfif isDone>checked</cfif>>
                                <cfif isDone>
                                    <p class="h4 fw-normal text-decoration-line-through text-muted" id="todoText#todosList.id#">#todosList.todo_text#</p>
                                <cfelse>
                                    <p class="h4 fw-normal" id="todoText#todosList.id#">#todosList.todo_text#</p>
                                </cfif>
                            </div>
                            <button class="deleteBtn btn btn-sm" data-id="#todosList.id#">✕</button>
                        </li>
                    </div>
                </cfoutput>
            </ul>
            <div class="d-flex justify-content align-items-center p-3">
                <span id="activeCount"></span>
                <div class="buttons d-flex align-items-center">
                    <button class="btn btn-sm all checkAll" id="allBtn">All</button>
                    <button class="btn btn-sm activec" id="activeBtn">Active</button>
                    <button class="btn btn-sm completed" id="completedBtn">Completed</button>
                    <div id="clearCbtn"></div>
                </div>
            </div>
            </ul>
            </div>
        </div>
    </div><br>
</div><br><br>
<div class="text-center text-muted me-2" style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 12px;">
    <div class="">Double-click to edit a todo</div>
    <div class="">Created by <a href="https://pandialex.github.io/Alex-AI/" class="text-secondary hover">Alex</a></div>
    <div class="">Updated by the TodoMVC Team</div>
    <div class="">Part of <a href="https://todomvc.com/" class="text-secondary">TodoMVC</a></div>
</div>
</body>
</html>