var numberOfDrumsButton = document.querySelectorAll(".drum").length;
for(var i = 0; i<numberOfDrumsButton; i++){

    document.querySelectorAll(".drum")[i].addEventListener("click" , function(){

       var buttoninnerHTML = this.innerHTML;
   
        makeSound(buttoninnerHTML);
      });
     }

 document.addEventListener("keypress", function(event){
     makeSound(event.key);
    });

     function makeSound(key) {

      switch (key) {
       case "w":
          var crash = new Audio("voice/crash.mp3");
           crash.play();
           break;

       case "a":
          var kick = new Audio("voice/kick-bass.mp3");
           kick.play();
           break;

       case "s":
         var snare = new Audio("voice/snare.mp3");
          snare.play();
          break;

       case "d":
         var tom1 = new Audio("voice/tom-1.mp3");
          tom1.play();
          break;

       case "j":
         var tom2 = new Audio("voice/tom-2.mp3");
         tom2.play();
         break;

       case "k":
         var tom3 = new Audio("voice/tom-3.mp3");
         tom3.play();
         break;

       case "l":
         var tom4 = new Audio("voice/tom-4.mp3");
         tom4.play();
         break;

      default: console.log(buttoninnerHTML);
     }
}

// yha anonymous funct use kiye h jo bina naam ka use hota or tb hota jb koi kaam thodey delay se krna hota 
//var audio = new Audio("voice/tom-1.mp3");
//audio.play();
//});

 //console.log(this.innerHTML);
 //this.style.color= "white"; ....isse text ka color white ho jayega 