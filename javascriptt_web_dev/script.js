//Nav bar toggle//
function toggleMenu(){
    var x = document.getElementById("expandNav");

    x.classList.toggle("visible");
}

//Image in aside change//
function changeOver (){
    document.getElementById("imageChange").src="images/naruto_beast.png"; //https://www.pngwing.com/en/free-png-mlpjd//
}

function changeOut (){
    document.getElementById("imageChange").src="images/naruto_normal.png";
}


//random generator game//
function randomizer(){
    var d = Math.floor(Math.random () * 9) + 1;
    var name = document.getElementById("name");
    var tail = document.getElementById("tail");
    var jin = document.getElementById("jin");
    var image = document.getElementById("image")
    if (d == 1) {
        name.innerHTML = "Shukaku";
        tail.innerHTML = "One";
        jin.innerHTML = "Bunpuku, Gaara";
        image.src = "images/one_tail.png"; //https://www.pngwing.com/en/free-png-pupwk//
    }

    else if (d == 2) {
        name.innerHTML = "Matatabi";
        tail.innerHTML = "Two";
        jin.innerHTML = "Yugito Nii"
        image.src = "images/two_tail.png"; //https://www.pngwing.com/en/free-png-hjrvm//
        image.alt = "Two Tails";
    }

    else if (d == 3) {
        name.innerHTML = "Isobu";
        tail.innerHTML = "Three";
        jin.innerHTML = "Rin Nohara, Yagura";
        image.src= "images/three_tail.png"; //https://www.pngwing.com/en/free-png-cgisp/download//
        image.alt = "Three Tails";
    }

    else if (d == 4) {
        name.innerHTML = "Son Goku";
        tail.innerHTML = "Four";
        jin.innerHTML = "Roshi";
        image.src="images/four_tail.png"; //https://www.pngwing.com/en/free-png-cbqwy//
        image.alt = "Four Tails";
    }

    else if (d == 5) {
        name.innerHTML = "Kokuo";
        tail.innerHTML = "Five";
        jin.innerHTML = "Han";
        image.src="images/five_tail.png"; //https://www.pngwing.com/en/free-png-pnfsf//
        image.alt = "Five Tails";
    }

    else if (d == 6) {
        name.innerHTML = "Saiken";
        tail.innerHTML = "Six";
        jin.innerHTML = "Utakata";
        image.src="images/six_tail.png"; //https://www.pngwing.com/en/free-png-twogu//
        image.alt = "Six Tails";
    }

    else if (d == 7) {
        name.innerHTML = "Chomei";
        tail.innerHTML = "Seven";
        jin.innerHTML = "Fu";
        image.src="images/seven_tail.png"; //https://www.pngwing.com/en/free-png-czzkn//
        image.alt = "Seven Tails";
    }

    else if (d == 8) {
        name.innerHTML = "Gyuki";
        tail.innerHTML = "Eight";
        jin.innerHTML = "Killer Bee";
        image.src="images/eight_tail.png"; //https://www.pngwing.com/en/free-png-hympl//
        image.alt = "Eight Tails";
    }

    else if (d == 9) {
        name.innerHTML = "Kurama";
        tail.innerHTML = "Nine";
        jin.innerHTML = "Naruto Uzumaki";
        image.src = "images/nine_tail.png"; //https://www.hiclipart.com/free-transparent-background-png-clipart-qntse//
        image.alt = "Nine Tails";
    }

}

//range bar slider//
function slide(){
    var x = document.getElementById("like").value;
    if (x > 7){
        document.getElementById("opinion").innerHTML = "Awesome";
    }

    else if (x > 5) {
        document.getElementById("opinion").innerHTML = "It's Good";
    }

    else {
        document.getElementById("opinion").innerHTML = "It's Alright";
    }
}

//user enters favourite character, depending on the character the background can change//
function backgroundChange() {
    var charName = document.getElementById("charInput").value.toLowerCase();
    var favouriteChar = document.getElementById("favourite")
    var backgroundContainer = document.getElementById("background");

    if (charName === "itachi") {
        backgroundContainer.style.backgroundImage = "url(images/crows.png)";  

    } 
    
    else if (charName === "naruto") {
        backgroundContainer.style.backgroundImage = "url(images/sage.jpg)";   

    }

    else if (charName === "sasuke") {
        backgroundContainer.style.backgroundImage = "url(images/susanoo.png)";
    }

    else if (charName === "sakura") {
        backgroundContainer.style.backgroundImage = "url(images/cherry_blossom.png)";
    }

    else {
        backgroundContainer.style.backgroundImage = "url(images/naruto_ship.png)";
    }

    favouriteChar.innerHTML = charName.toUpperCase();
    
}

//listeners//
document.getElementById("showHide").onclick = toggleMenu;
document.getElementById("imageChange").onmouseover = changeOver;
document.getElementById("imageChange").onmouseout = changeOut;
document.getElementById("generator").addEventListener("click", randomizer);
document.getElementById("like").onchange = slide;
document.getElementById("backgroundChange").addEventListener("click", backgroundChange);