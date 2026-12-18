/* ===== Script ===== */
      document.addEventListener("DOMContentLoaded", function () {
        const weeks = [
          ...document.querySelectorAll("#curriculum details.week"),
        ];
        weeks.forEach(function (w) {
          w.addEventListener("toggle", function () {
            if (window.matchMedia("(max-width:760px)").matches && w.open) {
              weeks.forEach(function (other) {
                if (other !== w) other.open = false;
              });
            }
          });
        });
      });
    

/* ===== Script ===== */
      (function () {
        var bar = document.querySelector(".sticky"),
          cta = document.querySelector(".hero .cta-row");
        if (!bar || !cta || !("IntersectionObserver" in window)) {
          if (bar) bar.classList.add("is-on");
          return;
        }
        new IntersectionObserver(
          function (en) {
            var e = en[0];
            var passed = !e.isIntersecting && e.boundingClientRect.bottom < 0;
            bar.classList.toggle("is-on", passed);
          },
          { threshold: 0 },
        ).observe(cta);
      })();
    

/* ===== #endorse-autoplay ===== */
      (function () {
        var t = document.querySelector(".endorse-track");
        if (!t) return;
        var paused = false;
        ["mouseenter", "touchstart", "focusin"].forEach(function (e) {
          t.addEventListener(
            e,
            function () {
              paused = true;
            },
            { passive: true },
          );
        });
        t.addEventListener("mouseleave", function () {
          paused = false;
        });
        setInterval(function () {
          if (paused || document.hidden) return;
          var s = t.querySelector(".endorse-quote");
          if (!s) return;
          var step = s.getBoundingClientRect().width + 16;
          var end = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4;
          t.scrollTo({
            left: end ? 0 : t.scrollLeft + step,
            behavior: "smooth",
          });
        }, 5000);
      })();
    

/* ===== #tr-image-editor ===== */
      /* Image edit mode: open this page with #edit at the end of the address to use it. Visitors never see it. */
      (function () {
        var ui = null,
          input = null,
          target = null,
          changed = 0,
          initialOpen = null;
        function remember() {
          if (!initialOpen)
            initialOpen = [].map.call(
              document.querySelectorAll("details"),
              function (d) {
                return d.hasAttribute("open");
              },
            );
        }
        function msg() {
          return changed
            ? "<b>" +
                changed +
                " image" +
                (changed > 1 ? "s" : "") +
                " replaced.</b> Click Download to save."
            : "<b>Image edit mode</b> — click any image to replace it.";
        }
        function on() {
          if (ui) return;
          remember();
          document.body.classList.add("tr-edit");
          ui = document.createElement("div");
          ui.id = "tr-edit-ui";
          ui.innerHTML =
            '<span class="tr-msg"></span><button type="button" class="tr-save">Download updated page</button><button type="button" class="tr-exit">Exit</button>';
          ui.querySelector(".tr-msg").innerHTML = msg();
          ui.querySelector(".tr-save").onclick = save;
          ui.querySelector(".tr-exit").onclick = function () {
            history.replaceState(null, "", location.pathname + location.search);
            off();
          };
          document.body.appendChild(ui);
          input = document.createElement("input");
          input.type = "file";
          input.accept = "image/*";
          input.style.display = "none";
          input.id = "tr-edit-input";
          input.onchange = pick;
          document.body.appendChild(input);
          document.addEventListener("click", grab, true);
        }
        function off() {
          document.body.classList.remove("tr-edit");
          if (ui) {
            ui.remove();
            ui = null;
          }
          if (input) {
            input.remove();
            input = null;
          }
          document.removeEventListener("click", grab, true);
        }
        function grab(e) {
          if (ui && ui.contains(e.target)) return;
          var img = e.target.closest && e.target.closest("img");
          if (!img) return;
          e.preventDefault();
          e.stopPropagation();
          target = img;
          input.value = "";
          input.click();
        }
        function pick() {
          var f = input.files && input.files[0];
          if (!f || !target) return;
          var r = new FileReader();
          r.onload = function () {
            var im = new Image();
            im.onload = function () {
              var max = 1600,
                w = im.naturalWidth,
                h = im.naturalHeight,
                k = Math.min(1, max / Math.max(w, h));
              var c = document.createElement("canvas");
              c.width = Math.round(w * k);
              c.height = Math.round(h * k);
              c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
              var png = /png|webp|gif/.test(f.type);
              target.removeAttribute("srcset");
              target.src = png
                ? c.toDataURL("image/png")
                : c.toDataURL("image/jpeg", 0.86);
              changed++;
              ui.querySelector(".tr-msg").innerHTML = msg();
            };
            im.src = r.result;
          };
          r.readAsDataURL(f);
        }
        function save() {
          var root = document.documentElement.cloneNode(true);
          ["#tr-edit-ui", "#tr-edit-input"].forEach(function (s) {
            var n = root.querySelector(s);
            if (n) n.remove();
          });
          var b = root.querySelector("body");
          b.classList.remove("tr-edit");
          if (!b.className) b.removeAttribute("class");
          var st = root.querySelector(".sticky");
          if (st) st.classList.remove("is-on");
          [].forEach.call(root.querySelectorAll("details"), function (d, i) {
            if (initialOpen[i]) d.setAttribute("open", "open");
            else d.removeAttribute("open");
          });
          var html = "<!DOCTYPE html>\n" + root.outerHTML;
          var a = document.createElement("a");
          a.href = URL.createObjectURL(new Blob([html], { type: "text/html" }));
          a.download = "21-day-gada-mudgar-challenge-tagda_raho-updated.html";
          document.body.appendChild(a);
          a.click();
          setTimeout(function () {
            URL.revokeObjectURL(a.href);
            a.remove();
          }, 1000);
        }
        function check() {
          if (location.hash === "#edit") on();
        }
        if (document.readyState === "loading")
          document.addEventListener("DOMContentLoaded", check);
        else check();
        window.addEventListener("hashchange", check);
      })();
    

/* ===== #vsl-youtube-v28 ===== */
      /* Hero video: thumbnail stays until tapped, then the YouTube player loads in the same frame */
      (function () {
        var ID = "XFmbF-mmWp0";
        function play(frame) {
          if (frame.classList.contains("is-playing")) return;
          var f = document.createElement("iframe");
          f.className = "vsl-yt";
          f.src =
            "https://www.youtube-nocookie.com/embed/" +
            ID +
            "?autoplay=1&playsinline=1&rel=0&modestbranding=1";
          f.title = "How the 21 days work";
          f.allow =
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
          f.allowFullscreen = true;
          f.referrerPolicy = "strict-origin-when-cross-origin";
          frame.appendChild(f);
          frame.classList.add("is-playing");
          try {
            (window.dataLayer = window.dataLayer || []).push({
              event: "vsl_play",
              video_id: ID,
            });
          } catch (e) {}
        }
        document.addEventListener("click", function (e) {
          if (document.body.classList.contains("tr-edit")) return;
          var fr = e.target.closest && e.target.closest(".vsl-frame");
          if (fr) play(fr);
        });
      })();
    

/* ===== #cdn-mobile-image-fallback ===== */
      (function () {
        var fallbackByAlt = {
          "Tagda Raho": "image-01.png",
          "Rishabh Malhotra with a Gada at Tagda Raho": "image-02.jpg",
          "Gada-Mudgar owner training with a Gada": "image-03.jpg",
          "Working professional at a desk": "image-04.jpg",
          "Yoga practitioners in a stretch": "image-05.jpg",
          "Gym-goer training with a dumbbell": "image-06.jpg",
          "Parent and child with Gada-Mudgars": "image-07.jpg",
          "Strength coach guiding an athlete": "image-08.jpg",
          "MS Dhoni": "image-09.jpg",
          "Rishabh Malhotra guiding a session at Tagda Raho": "image-10.jpg",
          "Coach leading a group Gada session": "image-11.jpg",
          "Yoga stretching and recovery session": "image-12.jpg",
          "Rishabh Malhotra with a Mudgar in a Tagda Raho video lesson": "image-13.jpg",
          "Daily Gada practice": "image-14.jpg",
          "Grip and control on the Gada handle": "image-15.jpg",
          "Overhead Gada swing": "image-16.jpg",
          "Yoga and recovery session": "image-17.jpg",
          "Andy Flower": "image-18.jpg",
          "Two people training with Gadas at Tagda Raho": "image-19.jpg",
          "Outdoor Gada training session": "image-20.jpg",
          "Group training class at Tagda Raho": "image-21.jpg",
          "Rishabh Malhotra, founder of Tagda Raho": "image-22.jpg",
          "Akash, Master Trainer": "image-23.jpg",
          "Raghul Sridharan, Coach": "image-24.jpg",
          "Gowri Murthy, Coach": "image-25.jpg",
          "Tagda Raho Gada": "image-26.jpg",
          "Tagda Raho Gada and Mudgar": "image-28.jpg"
        };

        document.querySelectorAll("img[src^='https://cdn.shopify.com']").forEach(function (img) {
          var filenameMatch = img.src.match(/(image-[0-9]+\.(?:png|jpg)(?:\?.*)?)$/);
          var fallback = filenameMatch
            ? filenameMatch[1].split("?")[0]
            : fallbackByAlt[img.alt];
          if (!fallback) return;

          img.decoding = "async";
          img.addEventListener("error", function () {
            if (img.dataset.localFallbackApplied) return;
            img.dataset.localFallbackApplied = "true";
            img.src = "images/" + fallback;
          });
        });
      })();
    
