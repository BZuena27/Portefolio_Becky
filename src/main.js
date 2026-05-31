gsap.registerPlugin(
  ScrollTrigger,
  ScrollSmoother,
  SplitText,
  ScrollToPlugin,
  Flip,
);

ScrollSmoother.create({
  smooth: 1,
  effects: true,
  smoothTouch: 0.1,
});

let landingText = SplitText.create(".maintext h1", {
  type: "chars",
  mask: "chars",
});
let alagtext = SplitText.create(".alagtext", {
  type: "words",
  mask: "lines",
});

window.addEventListener("load", () => {
  const counter = document.querySelector(".counter");
  const images = document.querySelectorAll("img");
  const underline = document.querySelector(".underline");
  const imageLength = images.length;
  let to_load = 0;
  const tl_loaded = gsap
    .timeline({ paused: true })
    .to(".loadingtext", {
      autoAlpha: 0,
      duration: 0.5,
      ease: "power2.inOut",
    })
    .to(
      ".colordiv",
      {
        y: "-100%",
        duration: 1,
        stagger: {
          each: 0.04,
          from: "edges",
        },
        ease: "expo.inOut",
      },
      "a",
    )
    .from(
      ".scaleImage",
      {
        scale: 2,
        duration: 2.5,
        ease: "expo.out",
      },
      "a",
    )
    .from(
      landingText.chars,
      {
        y: "100%",
        duration: 1.3,
        ease: "power2.out",
        stagger: 0.03,
      },
      "a",
    )
    .from(
      alagtext.words,
      {
        y: "100%",
        duration: 1.5,
        ease: "power2.out",
        stagger: 0.08,
      },
      "a",
    );

  const itemLoaded = () => {
    to_load++;
    const percent = ((to_load / imageLength) * 100).toFixed(0);
    counter.textContent = `${percent}%`;
    underline.style.width = `${percent}%`;
    if (to_load == imageLength) {
      tl_loaded.play(0);
    }
  };

  const preloadImage = (image) => {
    return new Promise((resolve) => {
      image.onload = resolve;
      image.onerror = resolve; // Important: résoudre aussi en cas d'erreur
      // Timeout après 5 secondes pour éviter de rester bloqué
      setTimeout(resolve, 5000);
    });
  };

  gsap.set(".loadingtext", {
    autoAlpha: 0,
  });

  const tl_namaste = gsap
    .timeline()
    .from(".namaste", {
      autoAlpha: 0,
      duration: 1,
      ease: "power2.inOut",
    })
    .to(".namaste", {
      delay: 1,
      autoAlpha: 0,
      duration: 1,
      ease: "power2.inOut",
    })
    .to(".loadingtext", {
      autoAlpha: 1,
      duration: 1.5,
      ease: "power2.inOut",
      onComplete: () => {
        chalo();
      },
    });
  const chalo = () => {
    images.forEach((img) => {
      img.src = `${img.dataset.src}`;
      preloadImage(img).then(() => {
        itemLoaded();
      });
    });
  };

  // document.querySelector(".loader").remove();
});

gsap.to(".image-div", {
  scrollTrigger: {
    trigger: ".image-div",
    start: "top top",
    end: "bottom top",
    pin: true,
    scrub: true,
  },
});

// navbar animation

let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
  if (window.scrollY > lastScrollY) {
    // scrolling down
    gsap.to("nav", {
      y: "-100%",
      duration: 0.5,
      ease: "power2.Out",
    });
  } else {
    // scrolling up
    gsap.to("nav", {
      y: "0%",
      duration: 0.5,
      ease: "power2.Out",
    });
  }
  lastScrollY = window.scrollY;
});

// links hover interaction

const links = document.querySelectorAll(".links");
let linkAnimating = false;

links.forEach((link, index) => {
  const first = link.querySelector("h3:nth-child(1)");
  const second = link.querySelector("h3:nth-child(2)");
  let h3up = SplitText.create(first, { type: "chars" });
  let h3bottom = SplitText.create(second, { type: "chars" });
  link.addEventListener("mouseenter", () => {
    if (linkAnimating === true) return;
    gsap.to(h3up.chars, {
      duration: 0.3,
      y: "-100%",
      stagger: 0.025,
      ease: "power3.inOut",
    });
    gsap.to(h3bottom.chars, {
      duration: 0.3,
      y: "-100%",
      stagger: 0.025,
      ease: "power3.inOut",
    });
    linkAnimating = true;
  });

  link.addEventListener("mouseleave", () => {
    gsap.to(h3up.chars, {
      duration: 0.3,
      y: "0%",
      stagger: -0.025,
      ease: "power3.inOut",
    });
    gsap.to(h3bottom.chars, {
      duration: 0.3,
      y: "0%",
      stagger: -0.025,
      ease: "power3.inOut",
      onComplete: () => {
        linkAnimating = false;
      },
    });
  });
});

// button hover interaction

const buttons = document.querySelectorAll(".buttondiv");
let buttonAnimating = false;

buttons.forEach((button, index) => {
  const first = button.querySelector("h2:nth-child(1)");
  const second = button.querySelector("h2:nth-child(2)");
  let h3up = SplitText.create(first, { type: "chars" });
  let h3bottom = SplitText.create(second, { type: "chars" });
  button.addEventListener("mouseenter", () => {
    if (buttonAnimating === true) return;
    gsap.to(h3up.chars, {
      duration: 0.3,
      y: "-100%",
      stagger: 0.025,
      ease: "power3.inOut",
    });
    gsap.to(h3bottom.chars, {
      duration: 0.3,
      y: "-100%",
      stagger: 0.025,
      ease: "power3.inOut",
    });
    linkAnimating = true;
  });

  button.addEventListener("mouseleave", () => {
    gsap.to(h3up.chars, {
      duration: 0.3,
      y: "0%",
      stagger: -0.025,
      ease: "power3.inOut",
    });
    gsap.to(h3bottom.chars, {
      duration: 0.3,
      y: "0%",
      stagger: -0.025,
      ease: "power3.inOut",
      onComplete: () => {
        buttonAnimating = false;
      },
    });
  });
});

// project animation

const projects = [
  {
    title: "Linux : fichiers <br>& sécurité",
    link: "./public/doc/Resume_TP_Linux_Complet_Rebecca_Bosake.pdf",
    year: 2025,
    tagline: "Exploration approfondie du système Linux",
    description: `Ce projet avait pour but d'explorer en profondeur le système Linux en étudiant les fichiers de configuration essentiels, en maîtrisant la gestion avancée des utilisateurs et groupes, et en comprenant les mécanismes de sécurité comme les permissions spéciales et sudo.`,
    techStack: ["Gestion utilisateurs & permissions", "Bits spéciaux (Sticky Bit,...)", "Sudo & privilèges", "Audit système"],
    highlights: ["Gestion avancée des utilisateurs et groupes", "Configuration sudo", "Audit et traçabilité système"],
  },
  {
    title: "Configuration DNS <br>& Apache2",
    link: "./public/doc/Resume_TP_DNS_Apache_Rebecca_Bosake.pdf",
    year: 2025,
    tagline: "Déploiement d'un serveur DNS et d'un hébergement web.",
    description: `Dans le cadre d'un projet pour une entreprise fictive nommée "ENTREPRISE", j'ai mis en place l'infrastructure réseau complète permettant la résolution de noms de domaine et l'hébergement de sites web. Le domaine configuré était entreprise.local avec un serveur DNS à l'adresse 192.168.179.142.`,
    techStack: ["Ubuntu Server, Bash", "Bind9 (DNS) & Apache2 (Web)", "HTML/CSS", "configuration réseau"],
    highlights: ["Déploiement et configuration DNS avec Bind9", "Création de zones et enregistrements DNS", "Installation Apache2 et intégration DNS-Web"],
  },
  {
    title: "Architecture<br>Load Balancer",
    link: "./public/doc/Resume_TP_Load_Balancer_HAProxy_Rebecca_Bosake.pdf",
    year: 2026,
    tagline: "Infrastructure web haute disponibilité avec load balancing",
    description: `Ce projet consistait à mettre en place une architecture réseau haute disponibilité avec trois machines Ubuntu Server interconnectées sur le même réseau. L'objectif était de garantir la continuité de service et d'optimiser la distribution du trafic web.`,
    techStack: ["Ubuntu Server, Bash", "Apache2 & HAProxy", "HTML/CSS, architecture réseau, UFW"],
    highlights: ["Déploiement de serveurs web en haute disponibilité", "Répartition de charge avec HAProxy et tests de continuité", "Sécurisation via UFW et documentation de l'architecture"],
  },
  {
    title: "Gestion du parc<br>avec GLPI",
    link: "https://files.catbox.moe/m7bujd.pdf",
    year: 2026,
    tagline: "Administration et suivi du parc informatique via GLPI.",
    description: `Dans le cadre de mon alternance chez Bouygues Construction IT, j'ai utilisé GLPI comme outil central de gestion du parc informatique. Ce projet couvre l'inventaire des équipements, le suivi des tickets d'incidents, la gestion des utilisateurs et l'affectation du matériel. GLPI m'a permis de comprendre le fonctionnement d'un service IT à grande échelle et les processus ITIL appliqués en entreprise.`,
    techStack: ["GLPI", "ITIL", "Ticketing", "Gestion de parc", "Active Directory"],
    highlights: ["Inventaire et suivi du cycle de vie des équipements informatiques", "Traitement des tickets d'incidents et demandes utilisateurs", "Affectation du matériel et gestion des licences logicielles"],
  },
  {
    title: "Active<br>Directory",
    link: "https://files.catbox.moe/f8pztf.pdf",
    year: 2026,
    tagline: "Déploiement et administration d'un Active Directory Windows Server.",
    description: `Ce projet porte sur la mise en place d'un Active Directory sous Windows Server. J'ai configuré un domaine, créé des unités d'organisation (OU), géré les utilisateurs et groupes, appliqué des stratégies de groupe (GPO) pour sécuriser l'environnement et automatiser les configurations postes.`,
    techStack: ["Windows Server", "Active Directory", "GPO", "DNS Windows", "PowerShell"],
    highlights: ["Création et gestion d'un domaine Active Directory complet", "Configuration des GPO pour sécuriser les postes utilisateurs", "Gestion centralisée des utilisateurs, groupes et unités d'organisation"],
  },
];

gsap.set(".projectoverlay .colordivs", {
  y: "100%",
});

const projectBox = document.querySelectorAll(".projectBox");
const previews = document.querySelectorAll(".projectPreview");

const projectsOverlay = document.querySelector(".projects-overlay");
const flipTarget = document.querySelector(".projectflip .project-img");
const closeBtn = document.querySelector(".closeBtn");

const heading = document.querySelector(".infoverview .heading");
const right = document.querySelector(".infoverview .right-part");

projectBox.forEach((box, index) => {
  box.addEventListener("click", () => {
    const originalParent = previews[index];

    const project = projects[index];
    heading.innerHTML = `<h3
                class="projecttitle text-[10vw] md:text-[5vw] leading-[1] text-white"
              >
                ${project.title}
              </h3>
              <div class="subheading flex items-center gap-[3vw] md:gap-[2vw]">
                <div class="year">
                  <h2
                    class="projectyear text-white text-[4vw] leading-[1.1] md:text-[2vw]"
                  >
                   ${project.year}
                  </h2>
                </div>
                <div class="shortdescription">
                  <h4
                    class="projectshorttag text-white text-[3vw] leading-[1] md:text-[1.3vw]"
                  >
                     ${project.tagline}
                  </h4>
                </div>
              </div>
              <div class="livelink mt-[3vw] md:mt-[1vw]">
                <a href="${project.link}" download>
                  <div
                    class="buttondiv w-fit border border-white cursor-pointer px-[3vw] md:px-[2vw] py-[1.5vw] md:py-[0.65vw] bg-[#242A23]"
                  >
                    <div class="links cursor-pointer h-[2rem] md:h-[2.6rem] overflow-hidden">
                      <h2
                        class="text-white text-[4vw] md:text-[1.3vw] leading-[1]"
                      >
                        Télécharger le PDF
                      </h2>
                      <h2
                        class="text-white text-[4vw] md:text-[1.3vw] leading-[1]"
                      >
                        Télécharger le PDF
                      </h2>
                    </div>
                  </div>
                </a>
              </div>
          `;
    right.innerHTML = `<div class="right-part-wrapper px-[2vw]">
              <div class="description">
                <h2 class="text-white text-[5.5vw] md:text-[2.5vw]">
                  description
                </h2>
                <h4
                  class="text-[2.5vw] md:text-[1.2vw] mt-[1.3vw] text-white leading-[1.2]"
                >
                  ${project.description}
                </h4>
              </div>
              <div
                class="techstackandhighlights mt-[4vw] md:mt-[2vw] h-[25vh] md:h-[20vh] w-full flex md:flex-row flex-col"
              >
                <div
                  class="techstack flex flex-row md:flex-col justify-between h-[50%] md:h-full w-full md:w-[35%]"
                >
                  <h2 class="text-white text-[4.5vw] md:text-[1.8vw]">
                    tech Stack
                  </h2>
                  <div class="tech flex mt-[1.5vw] flex-col gap-[0.2vw]">
                  ${project.techStack
                    .map(
                      (tech) =>
                        `<h4 class="text-white text-[2.5vw] md:text-[0.8vw] leading-[1.1]">${tech}</h4>`,
                    )
                    .join("")}
                    
                  </div>
                </div>
                <div
                  class="highlights flex flex-row md:flex-col justify-between h-[50%] md:h-full w-full w-[65%]"
                >
                  <h2 class="text-white text-[4.5vw] md:text-[1.8vw]">
                    highlights
                  </h2>
                  <div
                    class="tech flex mt-[1.5vw] flex-col gap-[1vw] md:gap-[0.4vw]"
                  >
                   ${project.highlights
                     .map(
                       (h) =>
                         `<h4 class="text-white text-[2.5vw] md:text-[1vw] leading-[1.1]">${h}</h4>`,
                     )
                     .join("")}
                  </div>
                </div>
              </div>
            </div>`;

    const previewImgDiv = previews[index].querySelector(".project-img");

    let title = SplitText.create(".projecttitle", {
      type: "chars",
      mask: "chars",
    });
    let year = SplitText.create(".projectyear", {
      type: "chars",
      mask: "chars",
    });
    let tag = SplitText.create(".projectshorttag", {
      type: "words",
      mask: "words",
    });

    gsap.set([title.chars, year.chars, tag.words], {
      y: "100%",
    });

    gsap.set(
      [
        ".closeBtn",
        ".livelink",
        ".description h2",
        ".techstackandhighlights h2",
        ".right-part-wrapper",
      ],
      {
        autoAlpha: 0,
      },
    );

    function closeProject() {
      closeBtn.removeEventListener("click", closeProject);

      const state = Flip.getState(previewImgDiv);

      gsap
        .timeline() // Flip animation (move image back to original box)
        .to(
          [
            ".closeBtn",
            ".livelink",
            ".description h2",
            ".techstackandhighlights h2",
            ".right-part-wrapper",
          ],
          {
            autoAlpha: 0,
            duration: 1.5,
            ease: "power2.inOut",
          },
          "a",
        )
        .to(
          [title.chars, year.chars, tag.words],
          {
            y: "100%",
            stagger: 0.05,
            duration: 1.4,
            ease: "expo.out",
          },
          "a",
        )
        .add(() => {
          originalParent.appendChild(previewImgDiv);
          Flip.from(
            state,
            {
              delay: 0.8,
              duration: 1.2,
              ease: "power3.inOut",
              absolute: true,
              scale: true,
            },
            "a",
          );
        })
        .to(".projectoverlay .colordivs", {
          y: "-100%",
          duration: 1,
          stagger: {
            each: 0.07,
            from: "edges",
          },
          ease: "power2.inOut",
          onComplete: () => {
            projectsOverlay.classList.add("hidden");
            gsap.set(".projectoverlay .colordivs", {
              y: "100%",
            });
          },
        });
    }

    const state = Flip.getState(previewImgDiv);

    // Make overlay visible
    projectsOverlay.classList.remove("hidden");

    // Add close event listener (once)
    closeBtn.addEventListener("click", closeProject);

    gsap
      .timeline()
      // Flip image into overlay target
      .add(() => {
        flipTarget.appendChild(previewImgDiv);
        Flip.from(state, {
          delay: 0.8,
          duration: 1,
          ease: "power3.inOut",
          absolute: true,
          scale: true,
        });
      })
      .to(".projectoverlay .colordivs", {
        y: "0%",
        duration: 1,
        stagger: {
          each: 0.07,
          from: "edges",
        },
        ease: "power2.inOut",
      })
      .to(
        [
          ".closeBtn",
          ".livelink",
          ".description h2",
          ".techstackandhighlights h2",
          ".right-part-wrapper",
        ],
        {
          autoAlpha: 1,
          duration: 1.5,
          ease: "power2.inOut",
        },
        "a",
      )
      .to(
        [title.chars, year.chars, tag.words],
        {
          y: "0%",
          stagger: 0.05,
          duration: 1.4,
          ease: "expo.out",
        },
        "a",
      );
  });

  box.addEventListener("mouseenter", () => {
    const image = previews[index].querySelector(".project-img img");
    gsap.to(previews[index], {
      "--moveX": "0%", // reveal the preview
      duration: 1.2,
      ease: "expo.out",
    });
    gsap.to(image, {
      scale: 1,
      duration: 1.2,
      ease: "expo.out",
    });
  });

  box.addEventListener("mouseleave", () => {
    const image = previews[index].querySelector(".project-img img");
    gsap.to(previews[index], {
      "--moveX": "100%", // hide again
      duration: 1,
      ease: "expo.out",
    }); // optional speed adjustment
    gsap.to(image, {
      scale: 1.2,
      duration: 1,
      ease: "expo.out",
    });
  });

  window.addEventListener("scroll", () => {
    gsap.to(previews, {
      "--moveX": "100%", // hide again
      duration: 1,
      ease: "expo.out",
    });
  });
});

// nav

const about = document.querySelector("#aboutlink");
const project = document.querySelector("#projectlink");
const reco = document.querySelector("#recolink");
const contact = document.querySelector("#contactlink");

about.addEventListener("click", () => {
  gsap.to(window, { duration: 0.8, scrollTo: "#about", ease: "power2.out" });
});
project.addEventListener("click", () => {
  gsap.to(window, { duration: 0.8, scrollTo: "#projects", ease: "power2.out" });
});
reco.addEventListener("click", () => {
  gsap.to(window, { duration: 0.8, scrollTo: "#cover", ease: "power2.out" });
});
contact.addEventListener("click", () => {
  gsap.to(window, { duration: 0.8, scrollTo: "#contact", ease: "power2.out" });
});


