 
      // Animação de entrada inicial segura (sem bugar header)
      gsap.registerPlugin(ScrollTrigger);
      window.addEventListener("load", () => {
        gsap.fromTo(
          "#hero-img",
          { scale: 1.1 },
          { scale: 1, duration: 2.2, ease: "power2.out" },
        );
        const tl = gsap.timeline();
        tl.from("#hero-badge", { y: -20, opacity: 0, duration: 1 }, "-=1.8")
          .from(
            "#hero-title",
            { y: 40, opacity: 0, duration: 1.2, ease: "power3.out" },
            "-=1.2",
          )
          .from("#hero-sub", { y: 20, opacity: 0, duration: 1 }, "-=1")
          .from("#hero-cta", { y: 20, opacity: 0, duration: 0.8 }, "-=0.7");
      });

      // Revelação no scroll otimizada
      const reveals = document.querySelectorAll(".reveal");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
            }
          });
        },
        { threshold: 0.05, rootMargin: "0px 0px -50px 0px" },
      );

      reveals.forEach((el) => observer.observe(el));

      // Envio WhatsApp
      function enviarWhatsApp() {
        const nome = document.getElementById("waNome").value;
        const servico = document.getElementById("waServico").value;
        if (!nome) {
          alert("Por favor, preencha seu nome para podermos te atender.");
          return;
        }
        const msg = `Olá, equipe Shekinah! Meu nome é *${nome}*. Gostaria de agendar: *${servico}*.`;
        window.open(
          `https://api.whatsapp.com/send?phone=5561999441038&text=${encodeURIComponent(msg)}`,
          "_blank",
        );
      }
    