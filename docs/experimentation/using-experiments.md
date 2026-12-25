---
title: Experiment results
slug: /feature-flags/testing-with-flags/experiment-results
description: Learn how to analyze experiment results, understand key metrics, and make data-driven decisions using Bayesian inference.
tags: ['experiments', 'feature-flag', 'test', 'bayesian']
---

import CenteredImg from '@site/src/components/centered-img/CenteredImg';

This page explains how to read the results of an experiment and decide what to roll out.

To open the results, click the name of the experiment on the **Experiments** page. You can do this at any time, whatever the status of the experiment.

## The experiment page

The page has three tabs:

- **Results**: The results of the latest iteration.
- **Iterations**: The iterations that have ended, with their results. See [View past iterations](#view-past-iterations).
- **Settings**: The settings of the experiment, and the button that [stops the experiment](/feature-flags/testing-with-flags/experiment-iterations#stop-the-experiment).

<CenteredImg
  imgURL="img/experimentation/experiments/experiment-result-conversion-rate.png"
  alt="Results tab of a running experiment, with the status bar and the primary goal"
  wSize="750px"
  borderWidth="1px"
/>

From top to bottom, the **Results** tab shows:

1. **Status bar**: The current iteration, when it started, the flag version it runs on, and its total number of users. You also stop the iteration here, and start the next one. See [Run iterations](/feature-flags/testing-with-flags/experiment-iterations).
2. **Who is counted**: The targeting rule and the flag the users come from.
3. **Advanced diagnostics**: The check that users are split between the variations as configured. See [Traffic allocation check](#traffic-allocation-check-srm).
4. **Goals**: One card for each goal, with a chart and a table. Click the arrow of a card to collapse it.

The first results appear within a few minutes of the start of the iteration.

## Results of each iteration

Each iteration has its own results. An event is counted only when it happened during the iteration and on the flag version of the iteration. Iterations are never added together, because their users may have seen different versions of the flag.

This means that:

- **A new iteration starts from zero users.** The results of the earlier iterations stay on the **Iterations** tab.
- **Events between two iterations are not counted.**
- **Short iterations are less reliable.** If an iteration ends before there is enough evidence, its result is marked **Not enough evidence**. Don't use it to choose a variation.

The **Results** tab always shows the latest iteration. After you stop an iteration, its results stay there until the next one starts.

### View past iterations

Open the **Iterations** tab of the experiment to see the iterations that have ended. For each one, the list shows when it started and ended, the flag version it ran on, the change that started it, and the number of users.

<CenteredImg
  imgURL="img/experimentation/experiments/iteration-list.png"
  alt="Iterations tab listing two past iterations"
  wSize="750px"
  borderWidth="1px"
/>

Click an iteration to see its results, the targeting it ran with, and what changed from the iteration before it.

<CenteredImg
  imgURL="img/experimentation/experiments/iteration-details.png"
  alt="Details of a past iteration with the changes from the previous one"
  wSize="750px"
  borderWidth="1px"
/>

The iteration that is running is not in this list. Its results are on the **Results** tab.

## Read the results of a goal

Each goal card has two tabs, **Conversion Rate** and **Evaluation**. On both, choose the metric of the chart from the list above it. Use the checkboxes in the table to show or hide a variation on the chart.

### Status of the primary goal

When a variation has more than a 95% chance to beat the baseline, the card of the primary goal shows a status and the variation's chance to beat the baseline:

- **Collecting data**: There isn't enough evidence yet. Keep the iteration running.
- **Enough evidence**: The result is reliable enough to make a decision.
- **Not enough evidence**: The iteration ended before there was enough evidence. Don't use it to choose a variation.

If no status is shown, no variation is clearly better than the baseline so far.

The status is for the metric you are viewing, **Conversion Rate** or **Value / User**.

:::info Safe to check anytime (peeking protection)
A high *Probability To Beat Baseline* only describes the moment you look at it. If you check often and stop as soon as it passes 95%, you will sometimes pick a winner that isn't one. The **Enough evidence** status uses an always-valid (sequential) test, so you can trust it no matter how often you look. **Collecting data** means that more data is needed, not that there is no difference.
:::

### Conversion Rate tab

This tab compares the variations using Bayesian inference:

- **Conversion Rate** or **Value / User**: The metric you chose. Conversion rate is the percentage of users who completed the goal (Goal User / Evaluation User).
- **Improvement**: How much better or worse the variation is than the baseline, calculated as `(variation − baseline) / baseline`. For example, `+12.5%`. It shows a dash (`—`) when the baseline is zero.
- **Probability To Beat Baseline**: How likely the variation is to be better than the baseline.
- **Probability To Be Best**: How likely the variation is to be the best of all the variations.
- **Expected Loss**: How much you can expect to lose by choosing this variation if it isn't the best one. Lower is safer.

:::info Understanding Expected Loss

Expected Loss helps you quantify the risk of choosing a variation. For example:
- Variation A: Expected Loss 2.5% means you might miss out on 2.5% better performance by choosing this
- Variation B: Expected Loss 0.1% means minimal risk - this is likely the best option

Lower expected loss indicates higher confidence that you're making the right choice.

:::

:::tip How to select the best variation

The Bucketeer team recommends selecting a variation with:
- **At least 95% Probability to Beat Baseline**
- **At least 95% Probability to Be Best**
- **Low Expected Loss** (ideally below 1%)

If no variation meets these criteria, keep the iteration running to collect more data.

:::

### Evaluation tab

This tab shows the numbers behind the results:

<CenteredImg
  imgURL="img/experimentation/experiments/experiment-result-evaluation.png"
  alt="Evaluation tab with the number of users, goals and values of each variation"
  wSize="750px"
  borderWidth="1px"
/>

- **Evaluation User**: The number of unique users who got the variation.
- **Goal Total**: The number of goal events, including repeated events from the same user.
- **Goal User**: The number of unique users who sent the goal event.
- **Value Total**: The sum of the values sent with the goal events, such as revenue or time spent.
- **Value / User**: The average value per user who completed the goal (Value Total / Goal User).

### Primary and secondary goals

When an experiment has more than one goal, only the **primary goal** decides it:

- The card of the primary goal has a **Primary** badge and shows the status.
- The cards of **secondary goals** show the same charts and tables, with a note that they don't drive the decision. Use them to learn and to watch for side effects.

See [Primary and secondary goals](/feature-flags/testing-with-flags/experiments#primary-and-secondary-goals) for why.

### Traffic allocation check (SRM)

Bucketeer checks that the users are split between the variations as you configured. A large difference, called a Sample Ratio Mismatch (SRM), usually means there is a problem in the setup that makes the results invalid.

- **Check passed**: Only the **Advanced diagnostics** row is shown. Open it to compare the observed and expected users of each variation.
- **Mismatch detected**: A red banner warns that the results may be invalid. Click **View per-variation details** to see which variations are affected.
- **Check not performed**: The reason is shown. For example, there aren't enough users yet.

:::tip Investigate mismatches before trusting results
Fix the cause (targeting rules, split, SDK setup) before you act on the results.
:::

## Make a decision

1. **Check the traffic allocation first.** If there is a mismatch, fix it before you trust the results.
2. **Look at the primary goal:**
   - **Enough evidence**, with a high probability to be best and a low expected loss: roll out the variation.
   - **Collecting data**: Keep the iteration running, even if the probabilities already look high.
   - **No status**: No variation has been shown to be better than the baseline, and some may be worse. Make sure the iteration has collected enough data, then check **Improvement** and **Expected Loss** to spot variations that are worse. Without a proven improvement, the baseline is the safe choice.
3. **Check the secondary goals.** Make sure the variation you choose doesn't hurt another metric.

### Roll out the winning variation

Open the **Settings** tab, click **Stop Experiment**, and select **Serve one variation** with the variation you chose. See [Stop the experiment](/feature-flags/testing-with-flags/experiment-iterations#stop-the-experiment).

To test another change instead, stop the iteration, edit the flag, and [start the next iteration](/feature-flags/testing-with-flags/experiment-iterations).
