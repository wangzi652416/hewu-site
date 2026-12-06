
    (function () {
      if(typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
      gsap.matchMedia().add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.registerPlugin(ScrollTrigger);

      const cards = [
        document.getElementById("obj-0"),
        document.getElementById("obj-1"),
        document.getElementById("obj-2"),
        document.getElementById("obj-3"),
        document.getElementById("obj-4"),
        document.getElementById("obj-5")
      ];

      // Compute responsive depth ring positions & docked 6-column row positions
      // Guarantees all 6 objects remain 100% inside 1280x720 and 1920x1080 without overlapping center text
      function getLayoutMetrics() {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const cardRect = {width:cards[0].offsetWidth,height:cards[0].offsetHeight};
        const cw = cardRect.width || 180;
        const ch = cardRect.height || 220;

        // Opening depth ring coordinates (x, y from top-left of viewport, plus scale & depth)
        const ring = [
          { x: vw * 0.08, y: vh * 0.10, scale: 0.88, opacity: 0.92 }, // Top-left
          { x: vw * 0.92 - cw, y: vh * 0.10, scale: 0.88, opacity: 0.92 }, // Top-right
          { x: vw * 0.04, y: vh * 0.50 - ch * 0.5, scale: 0.96, opacity: 0.98 }, // Mid-left
          { x: vw * 0.96 - cw, y: vh * 0.50 - ch * 0.5, scale: 0.96, opacity: 0.98 }, // Mid-right
          { x: vw * 0.11, y: vh * 0.88 - ch, scale: 0.84, opacity: 0.88 }, // Bottom-left
          { x: vw * 0.89 - cw, y: vh * 0.88 - ch, scale: 0.84, opacity: 0.88 } // Bottom-right
        ];

        // Docked 6-column row at bottom of viewport
        const gap = Math.min(20, vw * 0.014);
        const totalWidth = cw * 6 + gap * 5;
        const startX = (vw - totalWidth) / 2;
        const dockY = vh - ch - Math.max(28, vh * 0.055);

        const docked = cards.map((_, i) => ({
          x: startX + i * (cw + gap),
          y: dockY,
          scale: 1,
          opacity: 1
        }));

        return { ring: [ring[2], ring[0], ring[4], ring[5], ring[1], ring[3]], docked };
      }

      let tl;

      function buildTimeline() {
        if (tl) {
          tl.scrollTrigger && tl.scrollTrigger.kill();
          tl.kill();
        }

        const { ring, docked } = getLayoutMetrics();

        // Set initial state at progress = 0
        cards.forEach((card, i) => {
          gsap.set(card, {
            left: 0,
            top: 0,
            x: ring[i].x,
            y: ring[i].y,
            scale: ring[i].scale,
            opacity: ring[i].opacity
          });
        });

        gsap.set("#hero-block", { opacity: 1, scale: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" });
        gsap.set("#char-he", { yPercent: 0 });
        gsap.set("#char-wu", { yPercent: 0 });
        gsap.set("#narrative-01", { opacity: 0, y: -innerHeight * .15 });
        gsap.set(["#line-1", "#line-2"], { yPercent: 110, opacity: 0 });
        gsap.set("#line-3", { y: 18, opacity: 0 });
        gsap.set("#narrative-02", { opacity: 0, y: 24 });

        tl = gsap.timeline({
          scrollTrigger: {
            trigger: "#stage-track",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            invalidateOnRefresh: true
          }
        });

        // The image is oversized by 8% on every edge. Use viewport travel,
        // independent of CSS centering transforms, and reset both ends on resize.
        tl.fromTo("#bg-landscape",
          { x: 0, y: 0, xPercent: 0, yPercent: 0, scale: 1 },
          { y: -vhTravel(), scale: 1.025, ease: "none", duration: 1 }, 0);
        tl.fromTo("#bg-tree",
          { x: 0, y: 0, xPercent: 0, yPercent: 0, scale: 1 },
          { x: -Math.min(24, innerWidth * .012), scale: 1.02, ease: "none", duration: 1 }, 0);

        // 2. Hero exit: mask + structural scale/translate (0.08 -> 0.32)
        tl.to("#char-he", { yPercent: -105, ease: "power2.inOut", duration: 0.2 }, 0.08);
        tl.to("#char-wu", { yPercent: -105, ease: "power2.inOut", duration: 0.2 }, 0.11);
        tl.to("#hero-block", {
          opacity: 0,
          scale: 0.92,
          y: -28,
          clipPath: "inset(0% 0% 100% 0%)",
          ease: "power2.inOut",
          duration: 0.24
        }, 0.10);

        // 3. Mid-scroll: 01 合与物 line-by-line reveal (0.28 -> 0.56)
        tl.to("#narrative-01", { opacity: 1, duration: 0.08 }, 0.28);
        tl.to("#line-1", { yPercent: 0, opacity: 1, ease: "power3.out", duration: 0.14 }, 0.30);
        tl.to("#line-2", { yPercent: 0, opacity: 1, ease: "power3.out", duration: 0.14 }, 0.36);
        tl.to("#line-3", { y: 0, opacity: 1, ease: "power2.out", duration: 0.14 }, 0.42);

        // Fade out 01 合与物 before 02 arrives (0.56 -> 0.68)
        tl.to("#narrative-01", { opacity: 0, y: -innerHeight * .15 - 20, ease: "power2.in", duration: 0.12 }, 0.56);

        // 4. Six objects converge from depth ring to docked 6-column row (0.22 -> 0.72)
        cards.forEach((card, i) => {
          // Separate the horizontal and vertical legs so artifact cards never cross.
          tl.to(card, {x:docked[i].x,scale:1,opacity:1,ease:"power2.inOut",duration:.24},.22);
          tl.to(card, {y:docked[i].y,ease:"power2.inOut",duration:.24},.46);
        });

        // 5. End-scroll: 02 看见造物的方式 + 03 走近结构 co-present with 6 docked entries (0.68 -> 0.88)
        tl.to("#narrative-02", {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          duration: 0.2
        }, 0.68);
      }

      function vhTravel() { return Math.min(48, innerHeight * .04); }
      buildTimeline();

      let resizeTimer;
      function resizeScene() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {buildTimeline();ScrollTrigger.refresh();}, 180);
      }
      window.addEventListener("resize", resizeScene);
      return () => {clearTimeout(resizeTimer);window.removeEventListener("resize",resizeScene);if(tl){tl.scrollTrigger?.kill();tl.kill();}};
      });
    })();
