
 var numberOfDrumButtons = document.querySelectorAll(".drum").length;

 for (var i = 0; i<numberOfDrumButtons; i++) {

    document.querySelectorAll(".drum")[i].addEventListener("click", function () {
    
        var buttonInnerHTML  = this.innerHTML;

        switch (buttonInnerHTML) {
            case "O":
                  var audio = new Audio("sounds/tom-1.mp3");
                     audio.play();
                break;
        
            case "L":
                  var audio = new Audio("sounds/crash.mp3");
                    audio.play();
                break;

            case "I":
                  var audio = new Audio("sounds/tom-3.mp3");
                    audio.play();
                break;

            case "V":
                  var audio = new Audio("sounds/tom-4.mp3");
                    audio.play();
                break;

            case "I":
                  var audio = new Audio("sounds/tom-2.mp3");
                    audio.play();
                break;

            case "A":
                  var audio = new Audio("sounds/kick-bass.mp3");
                    audio.play();
                break;

             case "M":
                  var audio = new Audio("sounds/snare.mp3");
                    audio.play();
                break;




            default: console.log(buttonInnerHTML);
        }
    
    
        


 });
}
