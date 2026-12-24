---
title: Create an experiment
# sidebar_position: 
slug: /feature-flags/testing-with-flags/experiments
description: Create an experiment on a feature flag, choose who is in it, and pick its primary and secondary goals.
tags: ['test', 'experiments', 'A/B']
---

import CenteredImg from '@site/src/components/centered-img/CenteredImg';

This page shows how to create an experiment and choose its goals. For what an experiment is and how it runs, see [Experiments](/feature-flags/testing-with-flags).

## Create an experiment

To create experiments in Bucketeer, navigate to the **Experiments** tab on the dashboard, which provides an overview of all existing experiments within the current environment.

<CenteredImg
  imgURL="img/experimentation/experiments/experiment-list-waiting.png"
  alt="Experiment list showing different experiment states"
  wSize="650px"
  borderWidth="1px"
/>

You can search for experiments based on their name or description. To create a new experiment, click the **+ New Experiment** button.

### Required Fields

When creating an experiment, you need to provide:

- **Name**: A unique identifier for the experiment
- **Feature flag**: The flag that will be evaluated by the experiment. Each experiment uses one feature flag, but a flag can be used in multiple experiments
- **Targeting rule**: The rule of the flag that brings users into the experiment. You can choose any custom rule or the default rule. Only the users this rule serves are counted (see [Choose who is in the experiment](#choose-who-is-in-the-experiment))
- **Rollout & Variation Split**: The percentage of those users to include in the experiment, and how they are split between the variations
- **Baseline variation**: The reference variation (control group) used for comparison in the Bayesian inference algorithm
- **Goals**: One or more goals to measure in the experiment. The first goal you add is the **primary goal**, and the rest are **secondary goals** (see below). Multiple goals allow you to track different aspects of user behavior
- **Start At**: When the experiment begins collecting data
- **End At**: When the experiment stops. Maximum experiment duration is 30 days

<CenteredImg
  imgURL="img/experimentation/experiments/experiment-create.png"
  alt="Experiment creation form"
  wSize="450px"
  borderWidth="1px"
/>

After you select your goals, they appear in a list. The first goal is marked with a **Primary** badge. The primary goal is the metric that decides the experiment — the results page shows its status, such as **Enough evidence** — while the others are tracked for insight only. You can change which goal is primary by adjusting the order in which goals are selected.

:::tip Recommended test interval
The Bucketeer team recommends running experiments for at least two weeks to collect sufficient data and increase the experiment's reliability.
:::

:::info Experiments on a flag in a holdout group
If the flag is a target flag of a [holdout group](/experimentation/holdout-groups), the experiment counts only the users outside the holdout, as long as the SDK reports the reason `HOLDOUT`. An Android, iOS or Flutter SDK below its [minimum version](/experimentation/holdout-groups/measurement-and-results#minimum-sdk-versions) reports another reason, so the users it holds out are still counted in the experiment, under the holdout variation. See [Effects on other features](/experimentation/holdout-groups/effects-on-other-features#experiments).
:::

You can also add a **Description** to explain the objective of the experiment.

### Choose who is in the experiment

The targeting rule and the audience decide which users are counted:

- **Users who match the targeting rule and are in the audience** get a variation according to the split, and are counted in the results.
- **Users who match the rule but are outside the audience** get the single variation you choose for them, and are not counted.
- **Users served by any other rule** are not affected by the experiment, and are not counted.

For example, with an audience of 20% and a 50/50 split, 10% of the users who match the rule get each variation, and the other 80% stay outside the experiment.

The rule keeps its current strategy until the experiment starts. From then on, it serves the split you set in the form. At least two variations need a weight above 0%, and the baseline variation must be one of them.

### When an experiment can't be created

- **The flag is off.** Turn it on first.
- **Another experiment on the flag is scheduled or running in the same period.** Change the dates, or stop the other experiment.
- **The flag has a [progressive rollout](/feature-flags/creating-feature-flags/auto-operation/progressive-rollout) that is waiting or running.** Stop it first.
- **The flag has a [schedule](/feature-flags/creating-feature-flags/auto-operation/schedule) that runs before the experiment ends.** Move the schedule, or end the experiment sooner.

## After you create it

The experiment starts on its start date with Iteration 1. From then on the flag is locked. To start earlier, or to change the flag during the experiment, see [Run iterations](/feature-flags/testing-with-flags/experiment-iterations).

## Primary and secondary goals

When an experiment has more than one goal, exactly one of them drives the decision:

- **Primary goal**: The single metric the experiment is designed to improve (sometimes called the Overall Evaluation Criterion). On the results page it carries a **Primary** badge, and only this goal shows a status, such as **Enough evidence**. The first goal you attach is the primary goal.
- **Secondary goals**: All other goals. Their full results are still computed and displayed so you can learn from them, but they are informational only and do not drive the ship decision.

This mirrors how leading experimentation platforms work, and it protects you from the **multiple-comparisons problem**: the more metrics you check, the more likely one looks like a winner purely by chance. Deciding on a single primary metric up front keeps your conclusions trustworthy.

:::tip Choose your primary goal before you start
Decide which metric matters most before running the experiment, and add it as the first goal. Looking across many metrics after the fact and picking the one that "won" is a common way to fool yourself.
:::

## When to use multiple goals

Multiple goals help you understand the complete user journey by tracking different stages of user behavior. This allows you to:

- **Identify drop-off points**: See where users lose interest or encounter issues
- **Track conversion funnels**: Measure progression through critical steps
- **Detect side effects**: Ensure winning variations don't negatively impact other metrics (use secondary goals as guardrails)

For example, if testing a checkout flow, you might set "Completed Purchase" as the primary goal and track "Added to Cart" and "Viewed Checkout" as secondary goals. This reveals not just which variation has the best completion rate, but also where users drop off in the process.
