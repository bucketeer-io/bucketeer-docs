---
title: Run iterations
slug: /feature-flags/testing-with-flags/experiment-iterations
description: Start an experiment, stop its iteration, change the feature flag, start the next iteration, and stop the experiment.
tags: ['experiments', 'iterations', 'A/B']
---

import CenteredImg from '@site/src/components/centered-img/CenteredImg';

This page shows how to run an experiment from start to stop, and how to change its flag along the way. For what an iteration is, see [Experiments](/feature-flags/testing-with-flags).

:::info Required role

Starting and stopping an iteration or an experiment needs the **Editor** role in the environment ([Members](/organization-settings/members)).

:::

## Start the experiment

The experiment starts by itself on its start date. To start it earlier, open it from the **Experiments** page, click **Start Experiment** in the status bar, and confirm.

Iteration 1 starts at the same time.

## Change the flag with a new iteration

### 1. Stop the running iteration

1. Open the experiment from the **Experiments** page and stay on the **Results** tab.
2. In the status bar at the top, click **Stop**.
3. Confirm.

<CenteredImg
  imgURL="img/experimentation/experiments/iteration-running.png"
  alt="Status bar of a running iteration with the Stop button"
  wSize="750px"
  borderWidth="1px"
/>

The status bar now shows **Iteration 1 stopped**, and the flag can be edited again. The experiment itself is not over, so the **Experiments** page still lists it as running.

:::caution The flag keeps serving users

Stopping an iteration doesn't change the flag. Users still get the same variations, but their events are not counted until the next iteration starts.

:::

### 2. Update the flag

Change the flag on its own page. See [What you can change on the flag](#what-you-can-change-on-the-flag) for the limits.

If you add a variation, also give it a weight above 0% in the targeting rule of the experiment. A variation that the rule doesn't serve is not part of the experiment.

You can also skip this step and start the next iteration without changing the flag.

### 3. Start the next iteration

1. Go back to the **Results** tab of the experiment.
2. In the status bar, click **Start Iteration 2**.
3. Confirm.

<CenteredImg
  imgURL="img/experimentation/experiments/iteration-stopped.png"
  alt="Status bar between iterations with the Start Iteration 2 button"
  wSize="750px"
  borderWidth="1px"
/>

The new iteration uses the flag as it is at that moment, including its current split. It ends on the end date of the experiment, like the iteration before it.

The next iteration can start only if:

- the flag is on
- the end date of the experiment hasn't passed
- the targeting rule still splits users between at least two variations
- the baseline variation has a weight above 0%

:::info Users keep their variation when they can

A new iteration doesn't shuffle the users again. Users who are still in the experiment stay on the same variation, unless your change to the flag moves them.

:::

:::tip Leave enough time for the last iteration

A new iteration doesn't extend the experiment. If you start one shortly before the end date, it may not collect enough data. In that case, create a new experiment.

:::

## What you can change on the flag

A flag is locked while an iteration runs, so that every user in the iteration is measured on the same version of the flag.

| | While an iteration is running | Between iterations |
| --- | --- | --- |
| Targeting rules and split | Locked | Can be changed |
| Variations | Locked | Can be added and edited |
| Turning the flag on or off | Locked | Allowed, but the flag must be on to start the next iteration |
| Deleting the targeting rule of the experiment | Locked | Not allowed |
| Deleting a variation the experiment uses | Locked | Not allowed |
| Archiving the flag | Locked | Not allowed |

Two operations stay blocked until the whole experiment ends, even between iterations:

- creating a [progressive rollout](/feature-flags/creating-feature-flags/auto-operation/progressive-rollout) on the flag
- adding a [schedule](/feature-flags/creating-feature-flags/auto-operation/schedule) that runs before the experiment ends

## Stop the experiment

Stopping the experiment is different from stopping an iteration. It ends the running iteration as well, and **no new iteration can be started** afterwards.

1. Open the **Settings** tab of the experiment.
2. Click **Stop Experiment**.
3. Choose what the targeting rule serves from now on:
   - **Keep the split of the experiment**: The rule keeps the split it has now. You can change it on the flag page later.
   - **Serve one variation**: The rule serves the variation you choose to every user it matches.
4. Confirm.

<CenteredImg
  imgURL="img/experimentation/experiments/experiment-stop.png"
  alt="Stop Experiment dialog with two options for the targeting rule"
  wSize="450px"
  borderWidth="1px"
/>

An experiment also stops by itself on its end date, along with its running iteration.
