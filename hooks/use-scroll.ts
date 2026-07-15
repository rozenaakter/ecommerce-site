"use client";
import * as React from "react";
export function useScroll(threshold: number = 10){
  const [scrolled, setScrolled]=React.useState(false);
  React.useEffect(() =>{
    const handleScroll = () => {
      setScrolled(window.scrollY > threshold);
    };
    window.addEventListener("scroll", handleScroll);handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  },[threshold]);
  return scrolled;
}