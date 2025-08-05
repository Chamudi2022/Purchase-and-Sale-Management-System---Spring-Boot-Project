
// define function for fill data into table (tableBodyId ,dataList ,columnList ,editFunctionName ,deleteFunctionName ,viewFunctionName)
// first step == editFunction , deleteFunction , viewFunction are called (line 71 , 86 , 100). but those aren't defined. use callback method. these functions add as three of parameters
// second step == go fillDataIntoTable(); in employee.js adding three of function name equal to these three paramaters
const fillDataIntoTableOne = (tableBodyId, dataList, columnList, editFunction, deleteFunction, viewFunction, buttonvisibility = true) => {

    // clear exisisting content
    tableBodyId.innerHTML = "";


    dataList.forEach((dataOb, index) => {
        // create tr
        let tr = document.createElement("tr");


        // create td
        let tdIndex = document.createElement("td");
        // child append to parent
        tr.appendChild(tdIndex);

        // index is start 0. but id is start 1. so add one for index
        // parseInt is a method. it is used covert from string to integer
        // It value assign between opening and closing tags of tdIndex
        tdIndex.innerText = parseInt(index) + 1;


        for (const column of columnList) {
            // create td
            let td = document.createElement("td");
            //  child append to parent
            tr.appendChild(td);

            // if string, dataType of column
            if (column.dataType == "string") {
                // columnName get from column. it has in dataOb 
                // used array, reason = columnName has written within "" dueto it is string
                td.innerText = dataOb[column.columnName];
            }

            if (column.dataType == "function") {
                // used innerHTML, reason = can return multiple HTML codes inside the custom function.

                // columnName is a function it has in column
                // call columnName and pass to it dataOb
                td.innerHTML = column.columnName(dataOb);
            }
        }




        // create td relating modify coloumn in table
        let tdButtons = document.createElement("td");

        // edit,view,delete buttons has within the drop down
        // create div
        let div = document.createElement("div");
        div.className = "dropdown";
        tdButtons.appendChild(div);

        let dropdownButton = document.createElement("button");
        div.appendChild(dropdownButton);
        // dropdownButton.className = "btn btn-secondary dropdown-toggle";
        dropdownButton.className = "btn";
        dropdownButton.setAttribute("data-bs-toggle", "dropdown");
        dropdownButton.setAttribute("aria-expanded", "false");
        // dropdownButton.innerText = "Modify";
        dropdownButton.innerHTML = "<i class='fa-solid fa-ellipsis-vertical fa-beat fa-lg' style='color: #4000ff;'></i>"
        let dropdownUl = document.createElement("ul");
        div.appendChild(dropdownUl);
        dropdownUl.className = "dropdown-menu";

        let EditLi = document.createElement("li");
        dropdownUl.appendChild(EditLi);
        EditLi.className = "dropdown-item";

        // edit button add
        // create button
        let editButton = document.createElement("button");

        editButton.className = "btn btn-warning ms-1  fw-bold";
        // this text of edit set as label on buttons
        editButton.innerHTML = "Edit";

        // when edit button click after it should work

        // there are called when edit button click after trigger event of onclick in edit function.
        // execute log and call the function so call to parameter
        editButton.onclick = () => {
            console.log("Edit", dataOb);
            // call function
            // editFunction is parameter name. fillDataIntoTable has employeeEdit. editFunction call to function of employeeEdit
            editFunction(dataOb, index) //index = identify which row is edited
        }

        dropdownUl.appendChild(editButton);

        let deleteButton = document.createElement("button");

        deleteButton.className = "btn btn-danger ms-1  fw-bold";
        deleteButton.innerHTML = "Delete";

        // when delete button click after it should work  
        deleteButton.onclick = () => {
            // When click delete button in each of row. represent this all value of relevent row
            console.log("Delete", dataOb);
            // call function
            deleteFunction(dataOb, index);  //index = identify which row is deleted

        }
        dropdownUl.appendChild(deleteButton);


        let viewButton = document.createElement("button");

        viewButton.className = "btn btn-info ms-1 fw-bold";
        viewButton.innerHTML = "View";


        // when view button click after it should work
        viewButton.onclick = () => {
            console.log("View", dataOb);
            // call function
            viewFunction(dataOb, index);  //index = identify which row is viewed

        }

        dropdownUl.appendChild(viewButton);


        // create button
        // let editButton = document.createElement("button");

        // editButton.className = "btn btn-warning mt-1 fw-bold";
        // this text of edit set as label on buttons
        // editButton.innerHTML = "Edit";
        // child append to parent
        // tdButtons.appendChild(editButton);

        // when edit button click after it should work

        // there are called when edit button click after trigger event of onclick in edit function.
        // execute log and call the function so call to parameter
        // editButton.onclick = () => {
        // console.log("Edit", dataOb);
        // call function
        // editFunction is parameter name. fillDataIntoTable has employeeEdit. editFunction call to function of employeeEdit
        // editFunction(dataOb, index) //index = identify which row is edited
        // }


        // let deleteButton = document.createElement("button");

        // deleteButton.className = "btn btn-danger mt-1 fw-bold";
        // deleteButton.innerHTML = "Delete";
        // tdButtons.appendChild(deleteButton);

        // when delete button click after it should work  
        // deleteButton.onclick = () => {
        // When click delete button in each of row. represent this all value of relevent row
        // console.log("Delete", dataOb);
        // call function
        // deleteFunction(dataOb, index);  //index = identify which row is deleted

        // }

        // let viewButton = document.createElement("button");

        // viewButton.className = "btn btn-info mt-1 fw-bold";
        // viewButton.innerHTML = "View";
        // tdButtons.appendChild(viewButton);

        // when view button click after it should work
        // viewButton.onclick = () => {
        // console.log("View", dataOb);
        // call function
        // viewFunction(dataOb, index);  //index = identify which row is viewed

        // }

        // editFunction , deleteFunction , viewFunction are assigned. but those aren't defined. use callback method. these functions add as three of parameters in fillDataIntoTable (line 3)


        if (buttonvisibility) {
            // child append to parent
            tr.appendChild(tdButtons);
        }


        // child append to parent
        tableBodyId.appendChild(tr);


    });

}



// define function for fill data into table (tableBodyId ,dataList ,columnList ,editFunctionName ,deleteFunctionName)
// first step == editFunction , deleteFunction are called (line 71 , 86 , 100). but those aren't defined. use callback method. these functions add as two of parameters
// second step == go fillDataIntoInnerTable(); in employee.js adding three of function name equal to these two paramaters
const fillDataIntoInnerTableTwo = (tableBodyId, dataList, columnList, editFunction, deleteFunction, buttonvisibility = true) => {

    // clear exisisting content
    tableBodyId.innerHTML = "";


    dataList.forEach((dataOb, index) => {
        // create tr
        let tr = document.createElement("tr");


        // create td
        let tdIndex = document.createElement("td");
        // child append to parent
        tr.appendChild(tdIndex);

        // index is start 0. but id is start 1. so add one for index
        // parseInt is a method. it is used covert from string to integer
        // It value assign between opening and closing tags of tdIndex
        tdIndex.innerText = parseInt(index) + 1;


        for (const column of columnList) {
            // create td
            let td = document.createElement("td");
            //  child append to parent
            tr.appendChild(td);

            // if string, dataType of column
            if (column.dataType == "string") {
                // columnName get from column. it has in dataOb 
                // used array, reason = columnName has written within "" dueto it is string
                td.innerText = dataOb[column.columnName];
            }

            if (column.dataType == "function") {
                // used innerHTML, reason = can return multiple HTML codes inside the custom function.

                // columnName is a function it has in column
                // call columnName and pass to it dataOb
                td.innerHTML = column.columnName(dataOb);
            }
            if (column.dataType == "decimal") {
                // columnName get from column. it has in dataOb 
                // used array, reason = columnName has written within "" dueto it is string
                console.log(dataOb[column.columnName]);

                td.innerText = parseFloat(dataOb[column.columnName]).toFixed(2);
                //we can convert to decimal using parseFloat and set set two decimal point
            }
        }



        // create td
        let tdButtons = document.createElement("td");

        // create button
        let editButton = document.createElement("button");

        editButton.className = "btn btn-outline-warning mt-1";
        editButton.innerHTML = " <i class='fa fa-edit'></i>";
        // this icon of fal fa-edit set as label on button

        // child append to parent
        tdButtons.appendChild(editButton);

        // when edit button click after it should work

        // there are called when edit button click after trigger event of onclick in edit function.
        // execute log and call the function so call to parameter
        editButton.onclick = () => {
            console.log("Edit", dataOb);
            // call function
            // editFunction is parameter name. fillDataIntoTable has employeeEdit. editFunction call to function of employeeEdit
            editFunction(dataOb, index) //index = identify which row is edited
        }


        let deleteButton = document.createElement("button");

        deleteButton.className = "btn btn-outline-danger mt-1";
        deleteButton.innerHTML = " <i class='fa fa-trash'></i>";
        // this icon of trash set as label on button
        tdButtons.appendChild(deleteButton);

        // when delete button click after it should work  
        deleteButton.onclick = () => {
            // When click delete button in each of row. represent this all value of relevent row
            console.log("Delete", dataOb);
            // call function
            deleteFunction(dataOb, index);  //index = identify which row is deleted

        }


        // editFunction , deleteFunction are assigned. but those aren't defined. use callback method. these functions add as two of parameters in fillDataIntoInnerTable


        if (buttonvisibility) {
            // child append to parent
            tr.appendChild(tdButtons);
        }

        // child append to parent
        tableBodyId.appendChild(tr);


    });

}


// define function for fill data into table (tableBodyId ,dataList ,columnList ,editFunctionName ,deleteFunctionName ,viewFunctionName)
// first step == editFunction , deleteFunction , viewFunction are called (line 71 , 86 , 100). but those aren't defined. use callback method. these functions add as three of parameters
// second step == go fillDataIntoTable(); in employee.js adding three of function name equal to these three paramaters
const fillDataIntoTableTwo = (tableBodyId, dataList, columnList, editFunction, deleteFunction, viewFunction, buttonvisibility = true) => {

    // clear exisisting content
    tableBodyId.innerHTML = "";


    dataList.forEach((dataOb, index) => {
        // create tr
        let tr = document.createElement("tr");


        // create td
        let tdIndex = document.createElement("td");
        // child append to parent
        tr.appendChild(tdIndex);

        // index is start 0. but id is start 1. so add one for index
        // parseInt is a method. it is used covert from string to integer
        // It value assign between opening and closing tags of tdIndex
        tdIndex.innerText = parseInt(index) + 1;


        for (const column of columnList) {
            // create td
            let td = document.createElement("td");
            //  child append to parent
            tr.appendChild(td);

            // if string, dataType of column
            if (column.dataType == "string") {
                // columnName get from column. it has in dataOb 
                // used array, reason = columnName has written within "" dueto it is string
                td.innerText = dataOb[column.columnName];
            }

            if (column.dataType == "function") {
                // used innerHTML, reason = can return multiple HTML codes inside the custom function.

                // columnName is a function it has in column
                // call columnName and pass to it dataOb
                td.innerHTML = column.columnName(dataOb);
            }
            if (column.dataType == "decimal") {
                // columnName get from column. it has in dataOb 
                // used array, reason = columnName has written within "" dueto it is string
                console.log(dataOb[column.columnName]);

                td.innerText = parseFloat(dataOb[column.columnName]).toFixed(2);
                //we can convert to decimal using parseFloat and set set two decimal point
            }
        }



        // create td
        let tdButtons = document.createElement("td");

        // create button
        let editButton = document.createElement("button");

        editButton.className = "btn btn-warning mt-1 fw-bold";
        // this text of edit set as label on buttons
        editButton.innerHTML = "Edit";
        // child append to parent
        tdButtons.appendChild(editButton);

        // when edit button click after it should work

        // there are called when edit button click after trigger event of onclick in edit function.
        // execute log and call the function so call to parameter
        editButton.onclick = () => {
            console.log("Edit", dataOb);
            // call function
            // editFunction is parameter name. fillDataIntoTable has employeeEdit. editFunction call to function of employeeEdit
            editFunction(dataOb, index) //index = identify which row is edited
        }


        let deleteButton = document.createElement("button");

        deleteButton.className = "btn btn-danger mt-1 fw-bold";
        deleteButton.innerHTML = "Delete";
        tdButtons.appendChild(deleteButton);

        // when delete button click after it should work  
        deleteButton.onclick = () => {
            // When click delete button in each of row. represent this all value of relevent row
            console.log("Delete", dataOb);
            // call function
            deleteFunction(dataOb, index);  //index = identify which row is deleted

        }

        let viewButton = document.createElement("button");

        viewButton.className = "btn btn-info mt-1 fw-bold";
        viewButton.innerHTML = "View";
        tdButtons.appendChild(viewButton);

        // when view button click after it should work
        viewButton.onclick = () => {
            console.log("View", dataOb);
            // call function
            viewFunction(dataOb, index);  //index = identify which row is viewed

        }

        // editFunction , deleteFunction , viewFunction are assigned. but those aren't defined. use callback method. these functions add as three of parameters in fillDataIntoTable (line 3)


        if (buttonvisibility) {
            // child append to parent
            tr.appendChild(tdButtons);
        }

        // child append to parent
        tableBodyId.appendChild(tr);


    });

}

const fillDataIntoTableThree = (tableBodyId, dataList, columnList, buttonvisibility = true) => {

    // clear exisisting content
    tableBodyId.innerHTML = "";


    dataList.forEach((dataOb, index) => {
        // create tr
        let tr = document.createElement("tr");


        // create td
        let tdIndex = document.createElement("td");
        // child append to parent
        tr.appendChild(tdIndex);

        // index is start 0. but id is start 1. so add one for index
        // parseInt is a method. it is used covert from string to integer
        // It value assign between opening and closing tags of tdIndex
        tdIndex.innerText = parseInt(index) + 1;


        for (const column of columnList) {
            // create td
            let td = document.createElement("td");
            //  child append to parent
            tr.appendChild(td);

            // if string, dataType of column
            if (column.dataType == "string") {
                // columnName get from column. it has in dataOb 
                // used array, reason = columnName has written within "" dueto it is string
                td.innerText = dataOb[column.columnName];
            }

            if (column.dataType == "function") {
                // used innerHTML, reason = can return multiple HTML codes inside the custom function.

                // columnName is a function it has in column
                // call columnName and pass to it dataOb
                td.innerHTML = column.columnName(dataOb);
            }
            if (column.dataType == "decimal") {
                // columnName get from column. it has in dataOb 
                // used array, reason = columnName has written within "" dueto it is string
                console.log(dataOb[column.columnName]);

                td.innerText = parseFloat(dataOb[column.columnName]).toFixed(2);
                //we can convert to decimal using parseFloat and set set two decimal point
            }
            if (column.dataType == "image-array") {
                //create image tag
                let img = document.createElement("img");
                img.className = "w-25 h-25 rounded circle";
                //reset the photo
                //photo eka optional nisa if else baluwe
                if (dataOb[column.columnName] != null) {  //column eke thiyena value eka null nowenam
                    img.src = atob(dataOb[column.columnName]);  //atob use karala column eke thiyena value eka reset kirima
                } else {
                    img.src = "images/glass glue.jpg";
                }
                // columnName get from column. it has in dataOb 
                // used array, reason = columnName has written within "" dueto it is string 
                td.appendChild(img);
            }
        }



        // create td
        let tdButtons = document.createElement("td");

        let button = document.createElement("button");
        button.className = "btn btn-info fw-bold";
        button.innerText = "Click Me";
        button.onclick = () => {
            buttonModify.style.display = "block";
            window['editob'] = dataOb;      //set to window, dataOb as editob 
            window['editRowIndex'] = index;
        }



        tdButtons.appendChild(button);

        // editFunction , deleteFunction , viewFunction are assigned. but those aren't defined. use callback method. these functions add as three of parameters in fillDataIntoTable (line 3)


        if (buttonvisibility) {
            // child append to parent
            tr.appendChild(tdButtons);
        }



        // child append to parent
        tableBodyId.appendChild(tr);


    });

}

//define function for inner Table
const fillDataIntoInnerTableThree = (tableBodyId, dataList, columnList, buttonvisibility = true) => {

    // clear exisisting content
    tableBodyId.innerHTML = "";


    dataList.forEach((dataOb, index) => {
        // create tr
        let tr = document.createElement("tr");


        // create td
        let tdIndex = document.createElement("td");
        // child append to parent
        tr.appendChild(tdIndex);

        // index is start 0. but id is start 1. so add one for index
        // parseInt is a method. it is used covert from string to integer
        // It value assign between opening and closing tags of tdIndex
        tdIndex.innerText = parseInt(index) + 1;


        for (const column of columnList) {
            // create td
            let td = document.createElement("td");
            //  child append to parent


            // if string, dataType of column
            if (column.dataType == "string") {
                // columnName get from column. it has in dataOb 
                // used array, reason = columnName has written within "" dueto it is string
                td.innerText = dataOb[column.columnName];
            }

            if (column.dataType == "function") {
                // used innerHTML, reason = can return multiple HTML codes inside the custom function.

                // columnName is a function it has in column
                // call columnName and pass to it dataOb
                td.innerHTML = column.columnName(dataOb);
            }
            // if decimal, dataType of column
            console.log(column.dataType);

            if (column.dataType == "decimal") {
                // columnName get from column. it has in dataOb 
                // used array, reason = columnName has written within "" dueto it is string
                console.log(dataOb[column.columnName]);

                td.innerText = parseFloat(dataOb[column.columnName]).toFixed(2);
                //we can convert to decimal using parseFloat and set set two decimal point
            }
            tr.appendChild(td);
        }



        // create td
        let tdButtons = document.createElement("td");

        let button = document.createElement("button");
        button.className = "btn btn-info fw-bold";
        button.innerText = "Click Me";
        button.onclick = () => {
            buttonModify.style.display = "block";
            window['editob'] = dataOb;      //set to window, dataOb as editob 
            window['editRowIndex'] = index;
        }



        tdButtons.appendChild(button);

        // editFunction , deleteFunction , viewFunction are assigned. but those aren't defined. use callback method. these functions add as three of parameters in fillDataIntoTable (line 3)


        if (buttonvisibility) {
            // child append to parent
            tr.appendChild(tdButtons);
        }



        // child append to parent
        tableBodyId.appendChild(tr);


    });

}


// when click anywhere of row, show buttons 
const fillDataIntoTableFour = (tableBodyId, dataList, columnList, buttonvisibility = true) => {

    // clear exisisting content
    tableBodyId.innerHTML = "";


    dataList.forEach((dataOb, index) => {
        // create tr
        let tr = document.createElement("tr");


        // create td
        let tdIndex = document.createElement("td");
        // child append to parent
        tr.appendChild(tdIndex);

        // index is start 0. but id is start 1. so add one for index
        // parseInt is a method. it is used covert from string to integer
        // It value assign between opening and closing tags of tdIndex
        tdIndex.innerText = parseInt(index) + 1;


        for (const column of columnList) {
            // create td
            let td = document.createElement("td");
            //  child append to parent
            tr.appendChild(td);

            // if string, dataType of column
            if (column.dataType == "string") {
                // columnName get from column. it has in dataOb 
                // used array, reason = columnName has written within "" dueto it is string
                td.innerText = dataOb[column.columnName];
            }

            if (column.dataType == "function") {
                // used innerHTML, reason = can return multiple HTML codes inside the custom function.

                // columnName is a function it has in column
                // call columnName and pass to it dataOb
                td.innerHTML = column.columnName(dataOb);
            }
        }



        // create td


        tr.onclick = () => {
            buttonModify.style.display = "block";
            window['editob'] = dataOb;      //set to window, dataOb as editob 
            window['editRowIndex'] = index;
        }





        // editFunction , deleteFunction , viewFunction are assigned. but those aren't defined. use callback method. these functions add as three of parameters in fillDataIntoTable (line 3)





        // child append to parent
        tableBodyId.appendChild(tr);


    });

}


const fillDataIntoReportTableTwo = (tableBodyId, dataList, columnList) => {

    // clear exisisting content
    tableBodyId.innerHTML = "";


    dataList.forEach((dataOb, index) => {
        // create tr
        let tr = document.createElement("tr");


        // create td
        let tdIndex = document.createElement("td");
        // child append to parent
        tr.appendChild(tdIndex);

        // index is start 0. but id is start 1. so add one for index
        // parseInt is a method. it is used covert from string to integer
        // It value assign between opening and closing tags of tdIndex
        tdIndex.innerText = parseInt(index) + 1;


        for (const column of columnList) {
            // create td
            let td = document.createElement("td");
            //  child append to parent
            tr.appendChild(td);

            // if string, dataType of column
            if (column.dataType == "string") {
                // columnName get from column. it has in dataOb 
                // used array, reason = columnName has written within "" dueto it is string
                td.innerText = dataOb[column.columnName];
            }

            if (column.dataType == "function") {
                // used innerHTML, reason = can return multiple HTML codes inside the custom function.

                // columnName is a function it has in column
                // call columnName and pass to it dataOb
                td.innerHTML = column.columnName(dataOb);
            }
            if (column.dataType == "decimal") {
                // columnName get from column. it has in dataOb 
                // used array, reason = columnName has written within "" dueto it is string
                console.log(dataOb[column.columnName]);

                td.innerText = parseFloat(dataOb[column.columnName]).toFixed(2);
                //we can convert to decimal using parseFloat and set set two decimal point
            }
        }

        // child append to parent
        tableBodyId.appendChild(tr);


    });

}
















