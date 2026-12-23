const scrollTo = (dest: string) => {
  return () => {
    const element = document.getElementById(dest);
    if (element) {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      element.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };
};

export default scrollTo;
