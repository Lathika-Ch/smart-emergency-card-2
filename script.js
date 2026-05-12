function showProtectedSection() {

    document.getElementById("protected-section").classList.remove("hidden");
}

function checkPin() {

    let pin = document.getElementById("pin").value;

    if(pin === "1234") {

        alert("Authorized Access Granted");
    }

    else {

        alert("Incorrect Access Code");
    }
}

function editProfile() {

    let newName = prompt("Enter Name:");
    let newAge = prompt("Enter Age:");
    let newBlood = prompt("Enter Blood Group:");
    let newAllergy = prompt("Enter Allergies:");
    let newCondition = prompt("Enter Medical Condition:");
    let newContact = prompt("Enter Emergency Contact:");

    if(newName) {

        document.getElementById("name-text").innerText = newName;
    }

    if(newAge) {

        document.getElementById("age-text").innerText = newAge;
    }

    if(newBlood) {

        document.getElementById("blood-text").innerText = newBlood;
    }

    if(newAllergy) {

        document.getElementById("allergy-text").innerText = newAllergy;
    }

    if(newCondition) {

        document.getElementById("condition-text").innerText = newCondition;
    }

    if(newContact) {

        document.getElementById("contact-text").innerText = newContact;
    }

    alert("Profile Updated Successfully");
}
function changeProfilePhoto() {

    let file = document.getElementById("image-upload").files[0];

    if(file) {

        let reader = new FileReader();

        reader.onload = function(e) {

            document.getElementById("profile-image").src = e.target.result;
        };

        reader.readAsDataURL(file);
    }
}