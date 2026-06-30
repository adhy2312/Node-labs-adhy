"use client";

import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

interface CardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  delay?: number;
}

export function Card({ title, subtitle, children, delay = 0 }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(cardRef.current, 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, delay: delay, ease: "power3.out" }
    );
  }, [delay]);

  return (
    <div ref={cardRef} className="nodelab-card">
      <h2 style={{ fontSize: "1.1rem", marginBottom: subtitle ? "0.25rem" : "1rem" }}>{title}</h2>
      {subtitle && <p className="muted" style={{ marginBottom: "1.25rem" }}>{subtitle}</p>}
      
      <div>
        {children}
      </div>
    </div>
  );
}
