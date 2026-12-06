const homeBtn = document.querySelector(".home-btn");
const aboutBtn = document.querySelector(".about-btn");
const contactBtn = document.querySelector(".conta-btn");
const homePage = document.querySelector(".home-page-toggler");
const aboutPage = document.querySelector(".abt-home-page");
const contactPage = document.querySelector(".contact-page");
const head = document.querySelector(".header");
console.log(contactBtn);



homeBtn.addEventListener("click", () =>{
    head.classList.remove("header-top");
    contactPage.classList.remove("contact-show")
    aboutPage.classList.remove("about-show");
    homePage.classList.remove("home-page-remove")
    contactBtn.classList.remove("btn-active");
    aboutBtn.classList.remove("btn-active");
    homeBtn.classList.add("btn-active");
})

aboutBtn.addEventListener("click", () =>{
    head.classList.remove("header-top");
     contactPage.classList.remove("contact-show")
    homePage.classList.add("home-page-remove");
    aboutPage.classList.add("about-show");
    contactBtn.classList.remove("btn-active");
    homeBtn.classList.remove("btn-active");
    aboutBtn.classList.add("btn-active");
});

contactBtn.addEventListener("click", ()=>{
    homePage.classList.add("home-page-remove");
    aboutPage.classList.remove("about-show");
    head.classList.add("header-top");
    contactPage.classList.add("contact-show");
    homePage.classList.add("home-page-remove")
    aboutBtn.classList.remove("btn-active");
    contactBtn.classList.add("btn-active");
    
})
