const question = [ 
    {
    img : "imagesjeu/jeu1.jpg",
    options : ["Maroc", "France", "Portugal", "Danemark"],
    correctOption : "Maroc", 
},


 {
    img : "imagesjeu/jeu2.jpeg",
    options : ["Finlande", "Norvège", "Guadeloupe", "Espagne"],
    correctOption : "Norvège", 
}, 



{
    img : "imagesjeu/jeu3.jpg",
    options : ["Algérie", "Maroc", "Portugal", "Japon"],
    correctOption : "Maroc", 
},




{
    img : "imagesjeu/jeu4.jpg",
    options : ["Mexique", "Guadeloupe", "Philippines", "Tunisie"],
    correctOption : "Guadeloupe", 
},

{
    img : "imagesjeu/jeu5.jpg",
    options : ["Crète", "France", "Italie", "Portugal"],
    correctOption : "Portugal", 
}, 





{
    img : "imagesjeu/jeu6.jpg",
    options : ["État-unis", "Chine", "Japon", "UK"],
    correctOption : "UK",
},





 {
    img : "imagesjeu/jeu7.jpg",
    options : ["Portugal", "Japon", "Guadeloupe", "Perou"],
    correctOption : "Guadeloupe",
},




 {
    img : "imagesjeu/jeu8.jpg",
    options : ["Norvège", "Suède", "Danemark", "France"],
    correctOption : "Norvège",
}, 




 {
    img : "imagesjeu/jeu9.jpg",
    options : ["Guadeloupe", "Indonésie", "Mexique", "Espagne"],
    correctOption : "Guadeloupe",
},




 {
    img : "imagesjeu/jeu10.jpg",
    options : ["Chine", "Italie", "Japon", "Norvège"],
    correctOption : "Japon",

} ]








const btnStart = document.getElementById("btnStart")
const btnNext = document.getElementById("btnNext")
const container = document.getElementById("container")
const containerImage = document.getElementById("containerImage")
const containerChoices = document.getElementById("containerChoices")
const replayGame = document.getElementById("replayGame")
const time = document.getElementById("timer")



 

let currentImage = 0
let correctOption = 0
let timeID = null
let score = 0
let timeLeft = 15 


 




container.style.display = 'none'
btnStart.addEventListener ('click', () => {
    btnStart.style.display = 'none',
    container.style.display = 'block',
    showImage()
  } )
          
  


    


  function showImage() {

    setTime()
    const questionElement = question[currentImage]

    containerImage.innerHTML = ''
    const imageElement = document.createElement("img");
    imageElement.src = questionElement.img;
    imageElement.alt = "Question image";
    imageElement.classList.add('imageStyle');
    containerImage.appendChild(imageElement)

    
   
    containerChoices.innerHTML = '';
questionElement.options.forEach(option => {
    let buttonChoice = document.createElement('button');
    buttonChoice.textContent = option;
    buttonChoice.classList.add('choiceButton');




    buttonChoice.addEventListener('click', () => {
        document.querySelectorAll('.choiceButton').forEach(b => {
            b.classList.remove('buttonSelected');
        });
        buttonChoice.classList.add('buttonSelected');
    });

    containerChoices.appendChild(buttonChoice);
});



  }



  function setTime () {
    timeLeft = 15
    time.textContent = `Temps restant : ${timeLeft}s`
    if(timeID) {
        clearInterval(timeID)
    }


    const countTime = () => {
        timeLeft--;
        time.textContent = `Temps restant : ${timeLeft}s`
        if (timeLeft <= 5 && timeLeft > 0) {
            time.classList.add('timeWarning');
        } else {
        time.classList.remove('timeWarning');
        }
      
        if (timeLeft <= 0) {  
            time.classList.remove('timeWarning');
            clearInterval(timeID);
            revealResponse();
        
            setTimeout(() => {
                if (currentImage < question.length - 1) {
                    currentImage++;
                    showImage();
                } else {
                    endQuiz();
                }
            }, 1000);  
        }
      
        };
        timeID = setInterval(countTime, 1000)
  }







  function revealResponse() {
    if (timeLeft <= 0) {
        const correctOption = question[currentImage].correctOption;
        let correctButton = null;
  
        document.querySelectorAll('.choiceButton').forEach(b => {
            b.disabled = true;
            b.classList.remove('buttonSelected');
        });
  
        for (const bouton of document.querySelectorAll('.choiceButton')) {
            if (bouton.textContent === correctOption) {
                correctButton = bouton;
                break;
            }
        }

        if (correctButton) {
            correctButton.style.backgroundColor = 'lightgreen';
        }

    }


}








  function nextQuestion () {
    btnNext.addEventListener('click', () => {
        const selected = document.querySelector('.buttonSelected');

        if (currentImage >= question.length) {
            endQuiz();
            return;
        }
        
        
        if (selected) {
            const correctOption = question[currentImage].correctOption;

            document.querySelectorAll('.choiceButton').forEach(b => {
                b.disabled = true;
                if (b.textContent === correctOption) {
                    b.classList.add('correctOption');
                } else {
                    b.classList.add('wrongOption');
                }
            })



            if (selected.textContent === correctOption) {
                score++
            }

    

            setTimeout(()=> {
                currentImage++; 
                if (currentImage < question.length) {
                    showImage();
                } else {
                    endQuiz();
                } 

            } , 1000);
        } else {
            alert('Veuillez sélectionner une réponse avant de continuer.')
        } 
    });
 }

  nextQuestion()





 function endQuiz() {
    containerImage.innerHTML = ''
    containerChoices.innerHTML = ''
    time.style.display = 'none'
    btnNext.style.display ='none'
    replayGame.style.display ='block'

    let scoreElement = document.createElement('div')
    scoreElement.textContent = `Votre score est de ${score} sur ${question.length}`
    scoreElement.classList.add('scoreDisplay')
    containerImage.appendChild(scoreElement)
}
    
 

  



    replayGame.addEventListener('click', () => {
        location.reload()
    })


























