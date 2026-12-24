---
title: Experiments
slug: /feature-flags/testing-with-flags
description: An experiment compares the variations of a feature flag on your goals. It runs in iterations, so you can change the flag along the way and keep the results of each version apart.
tags: ['experiments', 'iterations', 'A/B', 'goals']
---

An experiment shows the variations of a feature flag to different users and compares them on the goals you choose, so you can decide which variation to roll out with data instead of a guess. You can run A/B tests with two variations, or multivariate tests with more.

## How it works

- An experiment measures one **feature flag** on one or more **goals**, for the users of one **targeting rule** of the flag.
- It runs in **iterations**. An iteration is one run of the experiment on a fixed version of the flag. Iteration 1 is created with the experiment and starts with it.
- While an iteration is running, the flag is locked, so that every user is measured on the same version of it.
- To change the flag, stop the iteration, update the flag, and start the next iteration. The experiment, its goals and its end date stay the same.
- Each iteration has its own results. Iterations are never added together.

If you never need to change the flag, the experiment has only Iteration 1, and there is nothing more to manage.

## When to use an experiment

- You want to know which variation of a flag performs better before you release it to everyone.
- You want to check that a change doesn't hurt other metrics.

To measure the combined effect of many flags over a long period, use a [holdout group](/experimentation/holdout-groups) instead.

## New iteration or new experiment

| What you want to change | What to do |
| --- | --- |
| The split between the variations | Start a new iteration |
| The conditions of the targeting rule | Start a new iteration |
| A variation, or add another one | Start a new iteration |
| The goals | Create a new experiment |
| The baseline variation | Create a new experiment |
| The targeting rule the experiment uses | Create a new experiment |

## Status of an experiment

| Status | Meaning |
| --- | --- |
| **Scheduled** or **Waiting** | The experiment hasn't started yet. No data is collected. |
| **Running** | The experiment has started. It collects data while an iteration is running, and none between two iterations. |
| **Stopped** | The experiment was stopped or reached its end date. No new iteration can be started. |

:::caution Before you start

- Create at least one [goal](/feature-flags/testing-with-flags/goals) to measure.
- The flag must be on, and its experiments can't overlap in time.
- Creating an experiment and running its iterations needs the **Editor** role in the environment ([Members](/organization-settings/members)). A **Viewer** can see the experiments and their results.

:::

## In this section

- [Create an experiment](/feature-flags/testing-with-flags/experiments): fill in the form, choose who is in the experiment, and pick the primary goal.
- [Run iterations](/feature-flags/testing-with-flags/experiment-iterations): start and stop iterations, change the flag between them, and stop the experiment.
- [Experiment results](/feature-flags/testing-with-flags/experiment-results): read the results of each iteration and decide what to roll out.

## Self-hosted Bucketeer

Iterations are hidden in the dashboard by default. They need a Bucketeer version later than v2.5.0. To show them, set this value in the Helm chart:

```yaml
web:
  env:
    experimentIterationEnabled: true
```
