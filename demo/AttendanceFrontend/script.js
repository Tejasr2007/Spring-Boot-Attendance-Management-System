
const API_URL = "http://localhost:8888/api/attendance";

const form = document.getElementById("attendanceForm");

// READ - Get all attendance records
async function getAttendance() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch attendance");
        }

        const data = await response.json();

        const table = document.getElementById("attendanceTable");

        table.innerHTML = "";

        if (data.length === 0) {
            table.innerHTML = `
                <tr>
                    <td colspan="9">No attendance records found</td>
                </tr>
            `;
            return;
        }

        data.forEach(item => {

            const row = `
                <tr>
                    <td>${item.attendanceId}</td>
                    <td>${item.studentName}</td>
                    <td>${item.studentRollNumber}</td>
                    <td>${item.courseName}</td>
                    <td>${item.sessionDate}</td>

                    <td class="${item.attendanceStatus === 'Present' ? 'present' : 'absent'}">
                        ${item.attendanceStatus}
                    </td>

                    <td>${item.sessionTopic}</td>
                    <td>${item.trainerName}</td>

                    <td>
                        <button class="edit-btn"
                            onclick="editAttendance(${item.attendanceId})">
                            Edit
                        </button>

                        <button class="delete-btn"
                            onclick="deleteAttendance(${item.attendanceId})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;

            table.innerHTML += row;

        });

    } catch (error) {

        alert("Error loading attendance records. Check your backend.");

        console.error(error);

    }
}


// CREATE AND UPDATE
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const id = document.getElementById("attendanceId").value;

    const attendance = {

        studentName: document.getElementById("studentName").value,

        studentRollNumber: document.getElementById("studentRollNumber").value,

        courseName: document.getElementById("courseName").value,

        sessionDate: document.getElementById("sessionDate").value,

        attendanceStatus: document.getElementById("attendanceStatus").value,

        sessionTopic: document.getElementById("sessionTopic").value,

        trainerName: document.getElementById("trainerName").value

    };

    try {

        let response;

        if (id === "") {

            // CREATE - POST

            response = await fetch(API_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(attendance)

            });

        } else {

            // UPDATE - PUT

            response = await fetch(`${API_URL}/${id}`, {

                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(attendance)

            });

        }

        if (!response.ok) {
            throw new Error("Operation failed");
        }

        alert(id === "" ?
            "Attendance Added Successfully!" :
            "Attendance Updated Successfully!");

        resetForm();

        getAttendance();

    } catch (error) {

        alert("Error saving attendance. Check your API endpoint.");

        console.error(error);

    }

});


// EDIT - Get record by ID and display in form
async function editAttendance(id) {

    try {

        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Attendance record not found");
        }

        const item = await response.json();

        document.getElementById("attendanceId").value = item.attendanceId;

        document.getElementById("studentName").value = item.studentName;

        document.getElementById("studentRollNumber").value = item.studentRollNumber;

        document.getElementById("courseName").value = item.courseName;

        document.getElementById("sessionDate").value = item.sessionDate;

        document.getElementById("attendanceStatus").value = item.attendanceStatus;

        document.getElementById("sessionTopic").value = item.sessionTopic;

        document.getElementById("trainerName").value = item.trainerName;

        document.getElementById("formTitle").innerText = "Update Attendance";

        document.getElementById("submitBtn").innerText = "Update Attendance";

        window.scrollTo(0, 0);

    } catch (error) {

        alert("Error fetching attendance details");

        console.error(error);

    }

}


// DELETE - Delete attendance by ID
async function deleteAttendance(id) {

    if (!confirm("Are you sure you want to delete this attendance?")) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${id}`, {

            method: "DELETE"

        });

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        alert("Attendance Deleted Successfully!");

        getAttendance();

    } catch (error) {

        alert("Error deleting attendance");

        console.error(error);

    }

}


// RESET FORM
function resetForm() {

    form.reset();

    document.getElementById("attendanceId").value = "";

    document.getElementById("formTitle").innerText = "Add Attendance";

    document.getElementById("submitBtn").innerText = "Add Attendance";

}


// Load records when page opens
getAttendance();
