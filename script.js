/*==================================================
        EMPLOYEE MANAGEMENT SYSTEM
==================================================*/

let employees = JSON.parse(localStorage.getItem("employees")) || [];

let editIndex = -1;

/*==================================================
        SAMPLE DATA (FIRST TIME ONLY)
==================================================*/

if (employees.length === 0) {

    employees = [

        {
            id: "EMP001",
            photo: "images/avatar.png",
            name: "John Smith",
            email: "john@example.com",
            department: "IT",
            position: "Frontend Developer",
            salary: 50000
        },

        {
            id: "EMP002",
            photo: "images/avatar.png",
            name: "Emma Wilson",
            email: "emma@example.com",
            department: "Finance",
            position: "Accountant",
            salary: 65000
        }

    ];

    saveEmployees();

}

/*==================================================
        SAVE TO LOCAL STORAGE
==================================================*/

function saveEmployees(){

    localStorage.setItem("employees", JSON.stringify(employees));

}

/*==================================================
        GENERATE EMPLOYEE ID
==================================================*/

function generateEmployeeID(){

    return "EMP" + String(Date.now()).slice(-5);

}

/*==================================================
        DISPLAY EMPLOYEES
==================================================*/

function displayEmployees(data = employees){

    const tableBody = document.getElementById("employeeBody");

    const emptyState = document.getElementById("emptyState");

    tableBody.innerHTML = "";

    if(data.length === 0){

        emptyState.style.display = "block";

        return;

    }

    emptyState.style.display = "none";

    data.forEach((emp,index)=>{

        tableBody.innerHTML += `

        <tr>

            <td>

                <img src="${emp.photo}"
                class="employee-img">

            </td>

            <td>${emp.id}</td>

            <td>${emp.name}</td>

            <td>${emp.email}</td>

            <td>${emp.department}</td>

            <td>${emp.position}</td>

            <td>₹${Number(emp.salary).toLocaleString()}</td>

            <td>

                <button
                class="edit-btn"
                onclick="editEmployee(${index})">

                <i class="fa-solid fa-pen"></i>

                </button>

                <button
                class="delete-btn"
                onclick="deleteEmployee(${index})">

                <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

    updateDashboard();

}

/*==================================================
        DASHBOARD CARDS
==================================================*/

function updateDashboard(){

    document.getElementById("totalEmployees").textContent =
    employees.length;

    const departments =
    [...new Set(employees.map(emp=>emp.department))];

    document.getElementById("totalDepartments").textContent =
    departments.length;

    let totalSalary = employees.reduce((sum,emp)=>

    sum + Number(emp.salary),0);

    let average =
    employees.length ?
    Math.round(totalSalary/employees.length) : 0;

    document.getElementById("averageSalary").textContent =
    "₹" + average.toLocaleString();

    let highest =
    employees.length ?

    Math.max(...employees.map(emp=>Number(emp.salary))) : 0;

    document.getElementById("highestSalary").textContent =
    "₹" + highest.toLocaleString();

    document.getElementById("activeEmployees").textContent =
    employees.length;

    document.getElementById("monthlySalary").textContent =
    "₹" + totalSalary.toLocaleString();

}

/*==================================================
        INITIAL LOAD
==================================================*/

displayEmployees();
/*==================================================
            ADD EMPLOYEE
==================================================*/

const employeeForm = document.getElementById("employeeForm");

employeeForm.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const department = document.getElementById("department").value;

    const position = document.getElementById("position").value.trim();

    const salary = document.getElementById("salary").value;

    const photoInput = document.getElementById("photo");

    /* Validation */

    if(name === "" ||
       email === "" ||
       department === "" ||
       position === "" ||
       salary === ""){

        alert("Please fill all required fields.");

        return;

    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){

        alert("Please enter a valid email address.");

        return;

    }

    let photo = "images/avatar.png";

    if(photoInput.files.length > 0){

        photo = URL.createObjectURL(photoInput.files[0]);

    }

    const employee = {

        id: generateEmployeeID(),

        photo,

        name,

        email,

        department,

        position,

        salary

    };

    employees.push(employee);

    saveEmployees();

    displayEmployees();

    employeeForm.reset();

    showToast("Employee Added Successfully ✅");

});


/*==================================================
            RESET BUTTON
==================================================*/

employeeForm.addEventListener("reset", () => {

    setTimeout(() => {

        document.getElementById("photo").value = "";

    }, 100);

});


/*==================================================
            TOAST NOTIFICATION
==================================================*/

function showToast(message){

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}
/*==================================================
            DELETE EMPLOYEE
==================================================*/

function deleteEmployee(index){

    const confirmDelete = confirm(
        "Are you sure you want to delete this employee?"
    );

    if(!confirmDelete) return;

    employees.splice(index,1);

    saveEmployees();

    displayEmployees();

    showToast("Employee Deleted Successfully");

}


/*==================================================
            EDIT EMPLOYEE
==================================================*/

function editEmployee(index){

    editIndex = index;

    const emp = employees[index];

    document.getElementById("name").value = emp.name;

    document.getElementById("email").value = emp.email;

    document.getElementById("department").value = emp.department;

    document.getElementById("position").value = emp.position;

    document.getElementById("salary").value = emp.salary;

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

    showToast("Edit Mode Enabled");

}


/*==================================================
        UPDATE EMPLOYEE AFTER EDIT
==================================================*/

employeeForm.addEventListener("submit", function(e){

    if(editIndex === -1){

        return;

    }

    e.preventDefault();

    employees[editIndex].name =
    document.getElementById("name").value;

    employees[editIndex].email =
    document.getElementById("email").value;

    employees[editIndex].department =
    document.getElementById("department").value;

    employees[editIndex].position =
    document.getElementById("position").value;

    employees[editIndex].salary =
    document.getElementById("salary").value;

    saveEmployees();

    displayEmployees();

    employeeForm.reset();

    editIndex = -1;

    showToast("Employee Updated Successfully");

});
