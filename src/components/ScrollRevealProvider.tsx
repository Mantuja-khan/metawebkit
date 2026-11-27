import { useEffect, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";

export function ScrollRevealProvider({ children }: { children: ReactNode }) {
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    const observeElements = () => {
      const elements = document.querySelectorAll(
        ".reveal-left, .reveal-right, .reveal-up"
      );
      elements.forEach((el) => observer.observe(el));
    };

    observeElements();

    // Re-check when DOM changes or route changes
    const timer = setTimeout(observeElements, 200);

    const mutationObserver = new MutationObserver(() => {
      observeElements();
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return <>{children}</>;
}
