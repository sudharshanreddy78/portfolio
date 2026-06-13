

```javascript
/* Typing Animation */

var typed = new Typed("#element", {
    strings: [
        "MCA Student",
        "Aspiring Software Engineer",
        "Java Developer",
        "Web Developer"
    ],
    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 1200,
    loop: true
});


/* Active Navbar Links */

let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {

    sections.forEach(sec => {

        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");

        if (top >= offset && top < offset + height) {

            navLinks.forEach(link => {
                link.classList.remove("active");
            });

            document.querySelector(
                "header nav a[href*=" + id + "]"
            ).classList.add("active");
        }
    });

};
```
