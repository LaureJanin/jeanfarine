import { useEffect } from "react";

// Les éléments portant la classe « apparition » se révèlent en entrant dans
// l'écran. Les styles sont dans App.scss.
export default function useApparition() {
  useEffect(() => {
    const elements = document.querySelectorAll(".apparition");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("visible"));
      return;
    }
    const observateur = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((entree) => {
          if (!entree.isIntersecting) return;
          entree.target.classList.add("visible");
          observateur.unobserve(entree.target);
        });
      },
      { threshold: 0.15 }
    );
    elements.forEach((element) => observateur.observe(element));
    return () => observateur.disconnect();
  }, []);
}
