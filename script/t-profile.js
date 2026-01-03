
function openModal() {
    document.getElementById("editModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("editModal").style.display = "none";
}

// Image Preview
document.getElementById("imageUpload").addEventListener("change", function (event) {
    const reader = new FileReader();
    reader.onload = function () {
        document.getElementById("previewImage").src = reader.result;
    };
    reader.readAsDataURL(event.target.files[0]);
});

// Save Profile
function saveProfile() {
    document.getElementById("nameText").innerText =
        document.getElementById("nameInput").value;

    document.getElementById("emailText").innerHTML =
        "<strong>Email:</strong> " + document.getElementById("emailInput").value;

    document.getElementById("employeeIdText").innerHTML =
        "<strong>Employee ID:</strong> " + document.getElementById("employeeIdInput").value;

    document.getElementById("subjectText").innerHTML =
        "<strong>Subject:</strong> " + document.getElementById("subjectInput").value;

    const newPic = document.getElementById("previewImage").src;
    if (newPic) {
        document.getElementById("profilePic").src = newPic;
    }

    closeModal();
}
