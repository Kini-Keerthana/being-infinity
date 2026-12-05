const user = [{
    "name": "Jane Doe",
    "image": "jane.png",
    "gender": "Female",
}, {
    "name": "John Doe",
    "image": "john.png",
    "gender": "Male",
}]
var carid = 0;

function ToggleUser() {
    if (carid == 0) { carid = 1; } else { carid = 0; }
    const userName = document.getElementById("user-name");
    userName.innerText = user[carid].name;
    const userImage = document.getElementById("user-image");
    userImage.src = user[carid].image;
    const userGender = document.getElementById("user-gender");
    userGender.innerText = user[carid].gender;
}

function RandomUser() {
    fetch("https://randomuser.me/api")
        .then(function(res) {

            return res.json();
        }).then(function(data) {

            const gendeName = document.getElementById("user-gender");
            gendeName.innerText = data.results[0].gender;
            const useName = document.getElementById("user-name");
            useName.innerText = data.results[0].name.first + " " + data.results[0].name.last;
            const useImage = document.getElementById("user-image");
            useImage.src = data.results[0].picture.large;
        });
}