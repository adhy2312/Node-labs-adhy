# 08 AI ARCHITECTURE
> NodeLab Engineering Bible

## Purpose
Defines the strict philosophical and technical boundaries for Artificial Intelligence within the NodeLab ecosystem.

## Core Principle
NodeLab SHALL NOT become an LLM wrapper. NodeLab SHALL NOT use Machine Learning where deterministic engineering algorithms provide better correctness.

## Integration Flow
1. **Engineering Engine (NEE)** encounters an ambiguous state.
2. NEE queries the **ML Subsystem** for a specific perceptual task (e.g., "Identify this component footprint").
3. ML Subsystem returns a `Result`, a `Confidence Score`, and `Evidence`.
4. NEE evaluates the score against deterministic thresholds.
5. NEE, not the AI, makes the final engineering decision.

## Restrictions
- No continuous self-modification loops.
- No blind trust in generative AI for physics calculations.
- AI is strictly a perceptual oracle.

## Status
Approved v1.0
