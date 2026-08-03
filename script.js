/* =================================
   PORTFOLIO SCRIPT.JS
================================= */


/* ================================
   MOBILE NAVBAR MENU
================================ */


const menuBtn = document.querySelector(".menu-btn");

const navbar = document.querySelector(".navbar");


if(menuBtn){


    menuBtn.addEventListener("click",()=>{


        navbar.classList.toggle("active");


    });


}



/* Close menu after clicking link */


const navLinks = document.querySelectorAll(".navbar a");


navLinks.forEach(link=>{


    link.addEventListener("click",()=>{


        navbar.classList.remove("active");


    });


});





/* ================================
   TYPING EFFECT
================================ */


const typingText = document.querySelector(".typing");


const words = [


    "Software Developer",

    "AI Project Developer",

    "Full Stack Developer",

    "Python Developer",

    "Web Developer"


];


let wordIndex = 0;

let charIndex = 0;

let deleting = false;



function typingAnimation(){


    if(!typingText) return;



    let currentWord = words[wordIndex];



    if(!deleting){


        typingText.textContent =

        currentWord.substring(0,charIndex++);



        if(charIndex > currentWord.length){


            deleting = true;


            setTimeout(typingAnimation,1200);


            return;


        }


    }


    else{


        typingText.textContent =

        currentWord.substring(0,charIndex--);



        if(charIndex === 0){


            deleting = false;


            wordIndex++;



            if(wordIndex >= words.length){


                wordIndex = 0;


            }


        }


    }



    setTimeout(typingAnimation,80);


}



typingAnimation();
/* ================================
   SCROLL REVEAL ANIMATION
================================ */


const revealElements = document.querySelectorAll(".reveal");



function revealOnScroll(){


    revealElements.forEach(element=>{


        let windowHeight = window.innerHeight;


        let elementTop = element.getBoundingClientRect().top;


        let visiblePoint = 100;



        if(elementTop < windowHeight - visiblePoint){


            element.classList.add("active");


        }


    });


}



window.addEventListener(
    "scroll",
    revealOnScroll
);






/* ================================
   ACTIVE NAVIGATION
================================ */


const sections = document.querySelectorAll("section");



window.addEventListener("scroll",()=>{


    let current = "";



    sections.forEach(section=>{


        const sectionTop = section.offsetTop - 150;



        if(pageYOffset >= sectionTop){


            current = section.getAttribute("id");


        }


    });





    navLinks.forEach(link=>{


        link.classList.remove("active");



        if(link.getAttribute("href") === "#" + current){


            link.classList.add("active");


        }


    });



});
/* ================================
   AUTO YEAR FOOTER
================================ */


const year = document.querySelector(".year");



if(year){


    year.textContent = new Date().getFullYear();


}







/* ================================
   CONTACT FORM VALIDATION
================================ */


const contactForm = document.querySelector(".contact-form");



if(contactForm){


    contactForm.addEventListener("submit",(e)=>{


        e.preventDefault();



        const name = document.querySelector("#name").value.trim();



        const email = document.querySelector("#email").value.trim();



        const message = document.querySelector("#message").value.trim();





        if(name === "" || email === "" || message === ""){


            alert("Please fill all fields");


            return;


        }




        alert("Message sent successfully! 🚀");



        contactForm.reset();



    });


}
/* ================================
   PROJECT CARD HOVER EFFECT
================================ */


const cards = document.querySelectorAll(".project-card");



cards.forEach(card=>{


    card.addEventListener("mousemove",(e)=>{


        let x = e.offsetX;


        let y = e.offsetY;



        card.style.transform =

        `perspective(1000px)
        rotateX(${(y-150)/20}deg)
        rotateY(${(x-150)/20}deg)`;



    });




    card.addEventListener("mouseleave",()=>{


        card.style.transform = "";


    });



});








/* ================================
   BACK TO TOP BUTTON
================================ */


const topBtn = document.querySelector(".top-btn");



window.addEventListener("scroll",()=>{


    if(window.scrollY > 400){


        if(topBtn){


            topBtn.style.display = "flex";


        }


    }


    else{


        if(topBtn){


            topBtn.style.display = "none";


        }


    }


});





if(topBtn){


    topBtn.addEventListener("click",()=>{


        window.scrollTo({


            top:0,


            behavior:"smooth"


        });


    });


}
/* ================================
   PROJECT CATEGORY SWITCH
================================ */


function showProjects(type){


    const software = document.getElementById("software");

    const gaming = document.getElementById("gaming");



    if(type === "software"){


        if(software){

            software.classList.add("active");

        }


        if(gaming){

            gaming.classList.remove("active");

        }


    }



    else if(type === "gaming"){


        if(gaming){

            gaming.classList.add("active");

        }


        if(software){

            software.classList.remove("active");

        }


    }


}







/* ================================
   CERTIFICATE CATEGORY SWITCH
================================ */


function showCertificates(category, button){



    const certificates = document.querySelectorAll(".certificate-content");



    certificates.forEach(item=>{


        item.classList.remove("active");


    });





    const buttons = document.querySelectorAll(".certificate-btn");



    buttons.forEach(btn=>{


        btn.classList.remove("active");


    });






    const selectedCertificate = document.getElementById(category);



    if(selectedCertificate){


        selectedCertificate.classList.add("active");


    }





    if(button){


        button.classList.add("active");


    }



}