document.getElementById("resultForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;

    let english = Number(document.getElementById("english").value);
    let maths = Number(document.getElementById("maths").value);
    let science = Number(document.getElementById("science").value);

    // Validate marks
    if (english < 0 || english > 100 ||
        maths < 0 || maths > 100 ||
        science < 0 || science > 100) {

        alert("Please enter marks between 0 and 100");
        return;
    }

    // Calculate total
    let total = english + maths + science;

    // Calculate percentage
    let percentage = total / 3;

    // Grade
    let grade;

    if (percentage >= 90)
        grade = "A+";
    else if (percentage >= 80)
        grade = "A";
    else if (percentage >= 70)
        grade = "B";
    else if (percentage >= 60)
        grade = "C";
    else if (percentage >= 50)
        grade = "D";
    else
        grade = "F";

    // Pass / Fail
    let status;

    if (english >= 35 && maths >= 35 && science >= 35)
        status = "PASS";
    else
        status = "FAIL";

    let statusClass = status === "PASS" ? "pass" : "fail";

    // Display result
    document.getElementById("result").innerHTML = `
        <div class="result-card">

            <h2>📊 Result Summary</h2>

            <div class="result-item">
                <span>Student Name</span>
                <strong>${name}</strong>
            </div>

            <div class="result-item">
                <span>Roll Number</span>
                <strong>${roll}</strong>
            </div>

            <div class="result-item">
                <span>Total Marks</span>
                <strong>${total} / 300</strong>
            </div>

            <div class="result-item">
                <span>Percentage</span>
                <strong>${percentage.toFixed(2)}%</strong>
            </div>

            <div class="result-item">
                <span>Grade</span>
                <strong>${grade}</strong>
            </div>

            <div class="result-item">
                <span>Status</span>
                <strong class="${statusClass}">${status}</strong>
            </div>

        </div>
    `;
});