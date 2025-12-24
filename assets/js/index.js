// ^ Write your JavaScript code here

// add active calass to links when scroll on window
var navLinks = document.querySelectorAll(".nav-links a")
var sections = document.querySelectorAll("section")

var currentSectionID = "";

window.addEventListener("scroll", function () {
    for (var i = 0; i < sections.length; i++) {

        if (window.scrollY >= sections[i].offsetTop - 100)

            currentSectionID = sections[i].getAttribute("id")

    }

    for (var j = 0; j < navLinks.length; j++) {

        navLinks[j].classList.remove('active')

        var currentLink = navLinks[j].getAttribute('href');
        if (currentLink == "#" + currentSectionID) {

            navLinks[j].classList.add('active')
        }
    }

    showScrollToTopButton();


})


// Theme Toggle Button
var htmlTag = document.documentElement;
var modeBtn = document.querySelector('#theme-toggle-button');
var savedTheme = localStorage.getItem('theme');

// condition to get page mood from local storage 
if (savedTheme == 'dark') {

    htmlTag.classList.add('dark');

}

else {

    htmlTag.classList.remove('dark');

}

// function to choose page mode
modeBtn.addEventListener('click', function () {

    if (htmlTag.classList.contains('dark')) {

        htmlTag.classList.remove('dark');
        localStorage.setItem('theme', '')
    }

    else {

        htmlTag.classList.add('dark');
        localStorage.setItem('theme', 'dark')

    }

})


// Settings Toggle Button

var settingBtn = document.querySelector('#settings-toggle')
var sidebarSection = document.querySelector('#settings-sidebar')
var sidebarSectionWidth = sidebarSection.offsetWidth;
var closeBtn = document.querySelector('#close-settings')
var isOpen = false;
settingBtn.addEventListener('click', function () {
    if (isOpen == false) {
        sidebarSection.classList.remove('translate-x-full')
        sidebarSection.style.transform = "translateX(0px)";
        settingBtn.classList.remove('right-0')
        settingBtn.style.right = sidebarSectionWidth + "px"

        isOpen = true
    }

    else {

        sidebarSection.classList.add('translate-x-full')
        settingBtn.style.right = 0
        isOpen = false
    }
})

closeBtn.addEventListener('click', function () {

    sidebarSection.classList.add('translate-x-full')
    settingBtn.style.right = 0
    isOpen = false
})

// Sidebar Events

var body = document.body
var alexFontBtn = document.querySelector('[data-font="alexandria"]')
var tajawalFontBtn = document.querySelector('[data-font="tajawal"]')
var cairoFontBtn = document.querySelector('[data-font="cairo"]')
var resetBtn = document.querySelector('#reset-settings')

var savedFont = localStorage.getItem('font')

// condition to get saved font from local storage 

switch (savedFont) {

    case 'font-alexandria':
        body.classList.add('font-alexandria');
        body.classList.remove('font-tajawal', 'font-cairo');

        tajawalFontBtn.classList.remove('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
        cairoFontBtn.classList.remove('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
        alexFontBtn.classList.add('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
        alexFontBtn.classList.remove('border-slate-200', 'dark:border-slate-700')
        break;

    case 'font-tajawal':
        body.classList.add('font-tajawal')
        body.classList.remove('font-alexandria', 'font-cairo');

        alexFontBtn.classList.remove('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
        cairoFontBtn.classList.remove('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
        tajawalFontBtn.classList.add('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
        tajawalFontBtn.classList.remove('border-slate-200', 'dark:border-slate-700')

        break;
    case 'font-cairo':
        body.classList.add('font-cairo')
        body.classList.remove('font-alexandria', 'font-tajawal');

        alexFontBtn.classList.remove('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
        tajawalFontBtn.classList.remove('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
        cairoFontBtn.classList.add('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
        cairoFontBtn.classList.remove('border-slate-200', 'dark:border-slate-700')
        break;

    default:
        body.classList.add('font-cairo')
        body.classList.remove('font-alexandria', 'font-tajawal');

        alexFontBtn.classList.remove('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
        tajawalFontBtn.classList.remove('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
        cairoFontBtn.classList.add('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
        cairoFontBtn.classList.remove('border-slate-200', 'dark:border-slate-700')
}


function alexFont() {

    body.classList.remove('font-tajawal', 'font-cairo')
    body.classList.add('font-alexandria')
    localStorage.setItem('font', 'font-alexandria')

    tajawalFontBtn.classList.remove('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
    cairoFontBtn.classList.remove('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
    alexFontBtn.classList.add('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
    alexFontBtn.classList.remove('border-slate-200', 'dark:border-slate-700')
}

function tajawalFont() {

    body.classList.remove('font-alexandria', 'font-cairo')
    body.classList.add('font-tajawal')
    localStorage.setItem('font', 'font-tajawal')

    alexFontBtn.classList.remove('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
    cairoFontBtn.classList.remove('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
    tajawalFontBtn.classList.add('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
    tajawalFontBtn.classList.remove('border-slate-200', 'dark:border-slate-700')
}

function cairoFont() {

    body.classList.remove('font-alexandria', 'font-tajawal')
    body.classList.add('font-cairo')
    localStorage.setItem('font', 'font-cairo')


    alexFontBtn.classList.remove('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
    tajawalFontBtn.classList.remove('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
    cairoFontBtn.classList.add('border-primary', 'bg-slate-50', 'dark:bg-slate-800', 'active')
    cairoFontBtn.classList.remove('border-slate-200', 'dark:border-slate-700')

}
// font buttons click
alexFontBtn.addEventListener('click', alexFont)

tajawalFontBtn.addEventListener('click', tajawalFont)

cairoFontBtn.addEventListener('click', cairoFont)

resetBtn.addEventListener('click', function () {

    tajawalFont();

    themeBtnActive(themesBtns[0])

    htmlTag.style.cssText = `
    
    --color-primary: #6366f1; --color-secondary: #8b5cf6; --color-accent: #a855f7;
    `
    localStorage.setItem('savedThemeIndex', '0')

})


// slider theme colors

var themesBtns = Array.from(document.querySelector('#theme-colors-grid').children);
var themeBtnIndex = JSON.parse(localStorage.getItem('savedThemeIndex'));

themeColor()
themeBtnActive(themesBtns[themeBtnIndex])


for (var i = 0; i < themesBtns.length; i++) {

    themesBtns[i].addEventListener('click', function (e) {

        themeBtnActive(e.target)

        themeBtnIndex = themesBtns.indexOf(e.target)
        localStorage.setItem('savedThemeIndex', JSON.stringify(themeBtnIndex))
        console.log(themeBtnIndex);
        themeColor()

    })

}


// function to change theme page color

function themeColor() {

    switch (themeBtnIndex) {

        case 0:
            htmlTag.style.cssText = `
    
    --color-primary: #6366f1; --color-secondary: #8b5cf6; --color-accent: #a855f7;
    `
            break;

        case 1:
            htmlTag.style.cssText = `
    
    --color-primary: #ec4899; --color-secondary: #f97316; --color-accent: #fb923c;    `
            break;

        case 2:
            htmlTag.style.cssText = `
    
    --color-primary: #10b981; --color-secondary: #059669; --color-accent: #34d399;  `
            break;

        case 3:

            htmlTag.style.cssText = `
    
    --color-primary: #3b82f6; --color-secondary: #06b6d4; --color-accent: #22d3ee;  `
            break;

        case 4:

            htmlTag.style.cssText = `
    
    --color-primary: #ef4444; --color-secondary: #f43f5e; --color-accent: #fb7185;
  `
            break;

        case 5:

            htmlTag.style.cssText = `
    
    --color-primary: #f59e0b; --color-secondary: #ea580c; --color-accent: #fbbf24;
  `
            break;

    }
}

// function to active the theme button that clicked

function themeBtnActive(activeBtn) {

    for (var j = 0; j < themesBtns.length; j++) {

        themesBtns[j].classList.remove('ring-2', 'ring-primary', 'ring-offset-2', 'ring-offset-white', 'dark:ring-offset-slate-900')

    }

    activeBtn.classList.add('ring-2', 'ring-primary', 'ring-offset-2', 'ring-offset-white', 'dark:ring-offset-slate-900')

}


// Scroll to Top Button

var scrollToTopButton = document.querySelector('#scroll-to-top');

function showScrollToTopButton() {

    if (window.scrollY >= 400) {

        scrollToTopButton.classList.replace('opacity-0', 'opacity-100')
        scrollToTopButton.classList.replace('invisible', 'visible')
    }
    else {

        scrollToTopButton.classList.replace('opacity-100', 'opacity-0')
        scrollToTopButton.classList.replace('visible', 'invisible')
    }
}
scrollToTopButton.addEventListener('click', function () {

    // window.scrollTo(0, 0);

    window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
    });
})



// carusel 
var carusel = document.querySelector('#testimonials-carousel')
var nextTestimonialBtn = document.querySelector('#next-testimonial')
var prevTestimonialBtn = document.querySelector('#prev-testimonial')
var caruselTranslateValue = 0;

prevTestimonialBtn.addEventListener('click', function () {


    if (caruselTranslateValue == 0) {

        caruselTranslateValue = 100;
    }

    carusel.style.transform = `translateX(${caruselTranslateValue}%)`
    indicatorColor()

    console.log(caruselTranslateValue)

    caruselTranslateValue -= 33;
    if (caruselTranslateValue < 0) {

        caruselTranslateValue = 0
        carusel.style.transform = `translateX(${caruselTranslateValue}%)`
        console.log(caruselTranslateValue)
        indicatorColor()

    }


})
nextTestimonialBtn.addEventListener('click', function () {


    if (caruselTranslateValue == 100) {

        caruselTranslateValue = 0;

    }

    caruselTranslateValue += 33;

    carusel.style.transform = `translateX(${caruselTranslateValue}%)`
    indicatorColor()
    console.log(caruselTranslateValue)

    if (caruselTranslateValue > 100) {

        caruselTranslateValue = 0
        carusel.style.transform = `translateX(${caruselTranslateValue}%)`
        indicatorColor()
        console.log(caruselTranslateValue)
    }


})

// carousel indicators
var indicatorIndex;
var carouselIndicatorsBtns = Array.from(document.querySelectorAll('.carousel-indicator'));

carouselIndicatorsBtns[0].classList.add('active', 'bg-accent', 'scale-125')
carouselIndicatorsBtns[0].classList.remove('bg-slate-400', 'dark:bg-slate-600')

for (i = 0; i < carouselIndicatorsBtns.length; i++) {

    carouselIndicatorsBtns[i].addEventListener('click', function (e) {

        indicatiorRemoveActive()
        e.target.classList.add('active', 'bg-accent', 'scale-125')
        e.target.classList.remove('bg-slate-400', 'dark:bg-slate-600')
        indicatorIndex = carouselIndicatorsBtns.indexOf(e.target)
        indicatorCarousel()

    })
}

function indicatiorRemoveActive() {

    for (var j = 0; j < carouselIndicatorsBtns.length; j++) {

        carouselIndicatorsBtns[j].classList.remove('active', 'bg-accent', 'scale-125')
        carouselIndicatorsBtns[j].classList.add('bg-slate-400', 'dark:bg-slate-600')

    }
}

function indicatorCarousel() {

    switch (indicatorIndex) {

        case 0:
            caruselTranslateValue = 0;
            carusel.style.transform = `translateX(${caruselTranslateValue}%)`
            break;

        case 1:
            caruselTranslateValue = 34;
            carusel.style.transform = `translateX(${caruselTranslateValue}%)`
            break;

        case 2:
            caruselTranslateValue = 67;
            carusel.style.transform = `translateX(${caruselTranslateValue}%)`
            break;

        case 3:
            caruselTranslateValue = 100;
            carusel.style.transform = `translateX(${caruselTranslateValue}%)`
            break;


    }
}

function indicatorColor() {

    switch (caruselTranslateValue) {

        case 0:
            indicatiorRemoveActive()
            carouselIndicatorsBtns[0].classList.add('active', 'bg-accent', 'scale-125')
            carouselIndicatorsBtns[0].classList.remove('bg-slate-400', 'dark:bg-slate-600')
            break;
        case 34:
        case 33:
            indicatiorRemoveActive()
            carouselIndicatorsBtns[1].classList.add('active', 'bg-accent', 'scale-125')
            carouselIndicatorsBtns[1].classList.remove('bg-slate-400', 'dark:bg-slate-600')
            break;
        case 66:
        case 67:
            indicatiorRemoveActive()
            carouselIndicatorsBtns[2].classList.add('active', 'bg-accent', 'scale-125')
            carouselIndicatorsBtns[2].classList.remove('bg-slate-400', 'dark:bg-slate-600')
            break;

        case 100:
        case 99:
            indicatiorRemoveActive()
            carouselIndicatorsBtns[3].classList.add('active', 'bg-accent', 'scale-125')
            carouselIndicatorsBtns[3].classList.remove('bg-slate-400', 'dark:bg-slate-600')
            break;

    }
}


// navs and taps 


var navsAndTabsbuttons = Array.from(document.querySelectorAll('.portfolio-filter'))
var portfoiloItems = Array.from(document.querySelectorAll('.portfolio-item'))
var navsAndTabsbuttonIndex = 0;
console.log(navsAndTabsbuttons)
console.log(portfoiloItems)

for (var i = 0; i < navsAndTabsbuttons.length; i++) {

    navsAndTabsbuttons[i].addEventListener('click', function (e) {

        for (var j = 0; j < navsAndTabsbuttons.length; j++) {
            navsAndTabsbuttons[j].classList.remove('hover:shadow-lg', 'hover:shadow-primary/50', 'active', 'bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white', 'shadow-lg', 'shadow-primary/50')

            navsAndTabsbuttons[j].classList.add('hover:bg-slate-100', 'dark:hover:bg-slate-700', 'bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'border', 'border-slate-300', 'dark:border-slate-700')
        }

        e.target.classList.add('hover:shadow-lg', 'hover:shadow-primary/50', 'active', 'bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white', 'shadow-lg', 'shadow-primary/50')
        navsAndTabsbuttonIndex = navsAndTabsbuttons.indexOf(e.target)
        console.log(navsAndTabsbuttonIndex)
        showPortfoiloItems()

    })



}

// function to show Portfoilo Items

function showPortfoiloItems() {

    switch (navsAndTabsbuttonIndex) {
        case 0:
            for (var i = 0; i < portfoiloItems.length; i++) {

                portfoiloItems[i].style.cssText = ` transition: opacity 0.3s, transform 0.3s; opacity: 1; transform: scale(1); display: block;`
            }
            break;

        case 1:
            for (var i = 0; i < portfoiloItems.length; i++) {
                if (portfoiloItems[i].dataset.category == 'web') {
                    portfoiloItems[i].style.cssText = `opacity: 1; transform: scale(1); display: block;`
                }
                else {
                    portfoiloItems[i].style.cssText = ` opacity: 0; transform: scale(0.8); display: none;`
                }
            }
            break;
        case 2:
            for (var i = 0; i < portfoiloItems.length; i++) {
                if (portfoiloItems[i].dataset.category == 'app') {
                    portfoiloItems[i].style.cssText = `opacity: 1; transform: scale(1); display: block;`
                }
                else {
                    portfoiloItems[i].style.cssText = `opacity: 0; transform: scale(0.8); display: none;`
                }
            }
            break;
        case 3:
            for (var i = 0; i < portfoiloItems.length; i++) {
                if (portfoiloItems[i].dataset.category == 'design') {
                    portfoiloItems[i].style.cssText = `opacity: 1; transform: scale(1); display: block;`
                }
                else {
                    portfoiloItems[i].style.cssText = `opacity: 0; transform: scale(0.8); display: none;`
                }
            }
            break;

        case 4:
            for (var i = 0; i < portfoiloItems.length; i++) {
                if (portfoiloItems[i].dataset.category == 'ecommerce') {
                    portfoiloItems[i].style.cssText = `opacity: 1; transform: scale(1); display: block;`
                }
                else {
                    portfoiloItems[i].style.cssText = `opacity: 0; transform: scale(0.8); display: none;`
                }
            }
            break;
    }
}