# 11 FRONTEND SPEC
> NodeLab Engineering Bible

## Purpose
Defines the architectural design and aesthetic mandates for the `apps/web` Next.js Platform.

## Goals
- Provide a world-class, premium visual experience ("WOW" factor).
- High performance via Server-Side Rendering (SSR).
- Modular design system without heavy framework lock-in.

## Overview
The Web Platform is the visual face of "GitHub for Electronics". It allows users to browse branches, view schematic diffs, and read AI engineering reviews directly in the browser.

## Tech Stack
- **Framework**: Next.js 14+ (App Router).
- **Language**: TypeScript (Strict).
- **Styling**: TailwindCSS.
- **Components**: Radix UI primitives layered with shadcn/ui.
- **State Management**: React Query for caching API requests.

## Aesthetic Directives
- **Dark Mode Default**: Sleek, engineering-focused dark mode.
- **Glassmorphism**: Subtle transluscent layering for depth.
- **Micro-animations**: Smooth hover states and transitions to ensure the interface feels alive and responsive.
- **No Generic Colors**: Utilization of tailored HSL color palettes.

## Status
Approved v1.0
