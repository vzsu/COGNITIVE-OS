---
id: S3-C1
title: "Brier score: one number for accuracy and honesty at once"
source:
  author: Glenn W. Brier
  work: "Verification of forecasts expressed in terms of probability, Monthly Weather Review 78(1):1–3"
  year: 1950
evidence_grade: A
real_use: >
  Every resolved rep contributes one (p − o)². The app averages them.
counter: >
  Brier conflates calibration and resolution. A forecaster who always states the base rate is
  perfectly calibrated and useless. The app shows the decomposition, not just the headline number.
---
BS = mean of (p − o)², where p is your stated probability and o is 1 if it happened, 0 if not.
Lower is better. 0 is perfect, 0.25 is what you get by always saying 50%, 1.0 is confidently wrong
every time. It punishes confident wrongness far harder than hedged wrongness, which is the point.
