// GSAP vai funcionar de três maneiras diferentes no código: SCROLL SUAVE --> ANIMAÇÕES --> ANIMAÇÕES SUAVES //

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

ScrollSmoother.create({
    smooth: 1.5,
    effects: true,
});

function animarPagina() { 
    // Animações HERO
gsap.from(".hero", {
    opacity: 0,
    duration: 1,
});

gsap.from("picture:nth-child(2)", {
    y: 60,
    duration: 1,
});

gsap.from("picture:nth-child(1)", {
    y: -60,
    duration: 1,
});

// Animações CARDS
gsap.from(".card", {
    opacity: 0,
    y: 30,
    filter: "blur(10px)",
    stagger: 0.3,
    scrollTrigger: {
        trigger: ".cards",
        start: "0% 80%",
        scrub: true,
        end: "100% 70% ",
    },
});

gsap.from(".secaoObrigado ul li", {
    opacity: 0,
    x: 40,
    filter: "blur(10px)",
    stagger: 0.1,
    duration: 0.1,
    scrollTrigger: {
        trigger: ".secaoObrigado ul",
        start: "0% 80%",
        end: "100% 50%",
        scrub: 2,
    },
});

// Animações FOOTER

gsap.from("footer", {
    y: "-30%",
    immediateRender: false,
    scrollTrigger: {
        trigger: "footer",
        scrub: true,
        invalidateOnRefresh: true,
        end: "100% 100%",
    },
});
}

// Animações CARACTERES --> Juntamente com o PRE LOADER

// Selecionar todos os elementos da página que tem a classe textoSplit.
const grupoTextoSplit = document.querySelectorAll(".textoSplit");

// Animar cada um de maneira independente --> ForEach.
grupoTextoSplit.forEach((textoUnicoSplit) => {

    const split = SplitText.create(textoUnicoSplit, {
        type: " lines , chars, words ",
        mask: "lines",
    });

    gsap.from(split.chars, {
        y: 40,
        opacity: 0,
        duration: 0.3,
        stagger: 0.03,
        scrollTrigger: { 
            trigger: textoUnicoSplit, 
            start: "0% 80%",
            end: "100% 50%",
            scrub: 2
        }
    });
});

// PRELOADER --> CRIAR TIMELINE

const tl =  gsap.timeline({ 
    onComplete(){
        animarPagina() 
        gsap.to("#preLoader" , { 
            opacity: 0,
            onComplete(){ 
                gsap.to("#preLoader", {
                    display: "none"
                })
            }
        })
    }
}); 

tl.to("#preLoader path ", { 
    strokeDashoffset: 0,
    duration: 1.5
});


tl.to("#preLoader path ", { 
    fill:"rgb(168, 12, 19)",
    strokeDashoffset: 0,
    duration: .5
});






