
function openModal() {
    document.getElementById("editModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("editModal").style.display = "none";
}


document.getElementById("imageUpload").addEventListener("change", function (event) {
    const reader = new FileReader();
    reader.onload = function () {
        document.getElementById("previewImage").src = reader.result;
    };
    reader.readAsDataURL(event.target.files[0]);
});


function saveProfile() {
    document.getElementById("nameText").innerText =
        document.getElementById("nameInput").value;

    document.getElementById("emailText").innerHTML =
        "<strong>Email:</strong> " + document.getElementById("emailInput").value;

    document.getElementById("registerText").innerHTML =
        "<strong>Register No:</strong> " + document.getElementById("registerInput").value;

    document.getElementById("admissionText").innerHTML =
        "<strong>Admission No:</strong> " + document.getElementById("admissionInput").value;

    const newPic = document.getElementById("previewImage").src;
    if (newPic) {
        document.getElementById("profilePic").src = newPic;
    }

    closeModal();
}
