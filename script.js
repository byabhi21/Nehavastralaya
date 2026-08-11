/* =====================================================
   NEHA VASTRALAYA - WEBSITE JAVASCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", function () {


    /* =================================================
       LOADING SCREEN
    ================================================= */

    const loader = document.getElementById("loader");

    window.addEventListener("load", function () {

        setTimeout(function () {

            if (loader) {
                loader.classList.add("hide");
            }

        }, 1000);

    });


    /* =================================================
       MOBILE MENU
    ================================================= */

    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    if (menuBtn && mobileMenu) {

        menuBtn.addEventListener("click", function () {

            mobileMenu.classList.toggle("active");

            const icon = menuBtn.querySelector("i");

            if (mobileMenu.classList.contains("active")) {

                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");

            } else {

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            }

        });


        /* Close mobile menu after clicking */

        const mobileLinks =
            mobileMenu.querySelectorAll("a");

        mobileLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                mobileMenu.classList.remove("active");

                const icon =
                    menuBtn.querySelector("i");

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            });

        });

    }


    /* =================================================
       NAVBAR SCROLL EFFECT
    ================================================= */

    const navbar =
        document.querySelector(".navbar");

    window.addEventListener("scroll", function () {

        if (navbar) {

            if (window.scrollY > 50) {

                navbar.classList.add("scrolled");

            } else {

                navbar.classList.remove("scrolled");

            }

        }

    });


    /* =================================================
       BACK TO TOP
    ================================================= */

    const backToTop =
        document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 300) {

                backToTop.classList.add("show");

            } else {

                backToTop.classList.remove("show");

            }

        });


        backToTop.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                window.scrollTo({
                    top: 0,
                    left: 0,
                    behavior: "smooth"
                });

            }
        );

    }


    /* =================================================
       SCROLL REVEAL ANIMATION
    ================================================= */

    const revealElements =
        document.querySelectorAll(
            ".section-heading, " +
            ".about-container, " +
            ".collection-card, " +
            ".why-card, " +
            ".contact-container"
        );


    revealElements.forEach(function (element) {

        element.classList.add("reveal");

    });


    function revealOnScroll() {

        const windowHeight =
            window.innerHeight;


        revealElements.forEach(function (element) {

            const elementTop =
                element.getBoundingClientRect().top;


            if (elementTop < windowHeight - 100) {

                element.classList.add("active");

            }

        });

    }


    window.addEventListener(
        "scroll",
        revealOnScroll
    );

    revealOnScroll();


    /* =================================================
       WHATSAPP ENQUIRY SYSTEM
    ================================================= */

    const enquiryForm =
        document.getElementById("enquiryForm");


    if (enquiryForm) {

        enquiryForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                /* Get form values */

                const name =
                    document.getElementById(
                        "name"
                    ).value.trim();


                const phone =
                    document.getElementById(
                        "phone"
                    ).value.trim();


                const subject =
                    document.getElementById(
                        "subject"
                    ).value;


                const message =
                    document.getElementById(
                        "message"
                    ).value.trim();


                /* Check fields */

                if (
                    name === "" ||
                    phone === "" ||
                    subject === "" ||
                    message === ""
                ) {

                    alert(
                        "Please fill in all the fields."
                    );

                    return;

                }


                /* Validate phone */

                const phonePattern =
                    /^[0-9]{10}$/;


                if (!phonePattern.test(phone)) {

                    alert(
                        "Please enter a valid 10-digit phone number."
                    );

                    return;

                }


                /* =================================================
                   CREATE WHATSAPP MESSAGE
                ================================================= */

                const whatsappMessage =
                    "Hello Neha Vastralaya!%0A%0A" +

                    "*New Website Enquiry*%0A%0A" +

                    "*Name:* " +
                    encodeURIComponent(name) +
                    "%0A" +

                    "*Phone:* " +
                    encodeURIComponent(phone) +
                    "%0A" +

                    "*Enquiry Type:* " +
                    encodeURIComponent(subject) +
                    "%0A%0A" +

                    "*Message:*%0A" +
                    encodeURIComponent(message);


                /* =================================================
                   YOUR SHOP WHATSAPP NUMBER
                ================================================= */

                const shopWhatsApp =
                    "918676031016";


                /* Create WhatsApp URL */

                const whatsappURL =
                    "https://wa.me/" +
                    shopWhatsApp +
                    "?text=" +
                    whatsappMessage;


                /* Open WhatsApp */

                window.open(
                    whatsappURL,
                    "_blank"
                );


                /* Clear form */

                enquiryForm.reset();

            }
        );

    }


    /* =================================================
       SMOOTH SCROLLING
    ================================================= */

    const allLinks =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    allLinks.forEach(function (link) {

        link.addEventListener(
            "click",
            function (event) {

                const targetId =
                    this.getAttribute("href");


                if (
                    !targetId ||
                    targetId === "#"
                ) {

                    return;

                }


                const target =
                    document.querySelector(
                        targetId
                    );


                if (target) {

                    event.preventDefault();


                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            }
        );

    });


    /* =================================================
       WEBSITE STATUS
    ================================================= */

    console.log(
        "✓ Neha Vastralaya website loaded successfully!"
    );

});