---
title: Node.js
sidebar_position: 1
slug: /sdk/server-side/node-js
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

This category contains topics explaining how to configure Bucketeer's Node.js SDK.

:::caution

The Node.js SDK is currently in its Beta stage.
If you find any issues or have suggestions for improvement, feel free to open an [issue](https://github.com/bucketeer-io/node-server-sdk/issues).

:::

## Getting started

Before starting, ensure that you follow the [Getting Started](/getting-started) guide.

### Installing dependency

Install the dependency in your application.

<Tabs>
<TabItem value="npm" label="npm">

```sh showLineNumbers
npm install @bucketeer/node-server-sdk
```

</TabItem>
<TabItem value="yarn" label="Yarn">

```sh showLineNumbers
yarn add @bucketeer/node-server-sdk
```

</TabItem>
</Tabs>

### Importing SDK

Import the Bucketeer SDK into your application code.

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
import { initializeBKTClient, defineBKTConfig } from '@bucketeer/node-server-sdk';
```

</TabItem>
</Tabs>

### Initializing client

The SDK supports local and remote evaluations.

- [Local evaluation](#evaluating-users-within-sdk-locally): Evaluates end users within SDK locally.
- [Remote evaluation](#remote-evaluation): Evaluate end users on the server.

Configure the SDK config and user configuration.
:::info

The **featureTag** setting is the tag you configure when creating a Feature Flag. It will evaluate all the Feature Flags in the environment when it is not configured.<br />
**We strongly recommend** using tags to speed up the evaluation process and reduce the response latency.

:::
<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
const config = defineBKTConfig({
  apiEndpoint: 'YOUR_API_URL',
  apiKey: 'YOUR_API_KEY',
  featureTag: 'YOUR_TAG',
});
```

</TabItem>
</Tabs>

#### Custom configuration

:::info Custom configuration

Depending on your use, you may want to change the optional configurations available.

- **eventsFlushInterval** (Default is 30 seconds - specify in milliseconds)
- **eventsMaxQueueSize** (Default is 50)
- **logger** (Default is `DefaultLogger`)
- **enableLocalEvaluation** (Default is false)
- **cachePollingInterval** (Default is 1 minute - specify in milliseconds)
- **scheme** (Default is `https`) - Useful for local development when using `http`. If the `apiEndpoint` includes a scheme (e.g., `https://api.example.com`), the scheme from the URL will take precedence.
- **maxRetries** (Default is 3) - Maximum retry attempts for failed HTTP requests. Set to `0` to disable retries.
- **retryInitialInterval** (Default is 1 second - specify in milliseconds) - Initial backoff interval before the first retry.
- **retryMaxInterval** (Default is 10 seconds - specify in milliseconds) - Caps the exponential backoff interval. Set to `0` for no cap.
- **retryMultiplier** (Default is 2.0) - Multiplier controlling how quickly the backoff grows between retries.

The SDK automatically retries failed requests using exponential backoff. Set **maxRetries** to `0` to turn this off.

For more information, please check the Option implementation [here](https://github.com/bucketeer-io/node-server-sdk/blob/master/src/config.ts).

:::

#### Remote evaluation

To evaluate users on the server side you must create an API Key using the `Client SDK` role.

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
  const config = defineBKTConfig({
    apiEndpoint: 'YOUR_API_ENDPOINT',
    apiKey:'YOUR_API_KEY',
    featureTag: 'YOUR_FEATURE_TAG',
  });
  const client = initializeBKTClient(config);
```

</TabItem>
</Tabs>

Once the SDK is configured, please check this [section](#evaluating-user) to learn how to get the variation for a user.

#### Evaluating users within SDK locally

By evaluating users locally you can improve response time significantly.<br />
To evaluate them you must create an API Key using the `Server SDK` role.

The SDK will poll the Feature Flags and Segment Users from the server, and cache them in memory.

:::caution

The Server SDK API Key has access to all Feature Flags and Segment Users in the environment.<br />
Keep in mind that it might contain sensitive information, so be careful when sharing the key with others.

:::

:::info Rule-based segments

[Rule-based user segments](/feature-flags/segments#segment-rules) require the Node.js server SDK `v0.4.7` or later and Bucketeer `v2.3.0` or later. Older SDK versions only evaluate the segment's uploaded user list and ignore the segment rules when evaluating locally.

:::

When initializing the SDK you must enable the local evaluation setting.

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
  const config = defineBKTConfig({
    apiEndpoint: 'YOUR_API_ENDPOINT',
    apiKey:'YOUR_API_KEY',
    featureTag: 'YOUR_FEATURE_TAG',
    enableLocalEvaluation: true, // <--- Enable the local evaluation
    cachePollingInterval: 10 * 60000, // <--- Change the default interval if needed
    // scheme: 'http', // <--- Optional: Use 'http' for local development (defaults to 'https')
  });
  const client = initializeBKTClient(config);
```

</TabItem>
</Tabs>

Once the SDK is configured, please check this [section](#evaluating-user) to learn how to get the variation for a user.


## Supported features

### Evaluating user

The variation method determines whether or not a feature flag is enabled for a specific user.<br />
To check which variation a specific user will receive, you can use the client like below.

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
const showNewFeature = await client.getBoolVariation(
  user: User({
    id: 'USER_ID',
    data: {}, // The user attributes are optional
  }),
  featureId: 'YOUR_FEATURE_FLAG_ID',
  defaultValue: false
);
if (showNewFeature) {
  // The Application code to show the new feature
} else {
  // The code to run when the feature is off
}
```

</TabItem>
</Tabs>

:::note

The variation method will return the default value if the feature flag doesn't exist, or is archived, or if the request fails.

:::

### Variation types

The Bucketeer SDK supports the following variation types.

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
stringVariation(user: User, featureId: string, defaultValue: string): Promise<string>;

booleanVariation(user: User, featureId: string, defaultValue: boolean): Promise<boolean>;

numberVariation(user: User, featureId: string, defaultValue: number): Promise<number>;

objectVariation(user: User, featureId: string, defaultValue: BKTValue): Promise<BKTValue>;
```

</TabItem>
</Tabs>

### Getting evaluation details

The following methods will return the **evaluation details** for a specific feature flag. If the SDK cannot get the evaluation, or cannot convert the variation value to the requested type, it returns the default value, and the variable `reason` value will be `CLIENT`.

This is useful if you use another A/B Test solution with Bucketeer and need to know the variation name, reason, and other information.

#### Interfaces

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
stringVariationDetails(user: User, featureId: string, defaultValue: string): Promise<BKTEvaluationDetails<string>>;

booleanVariationDetails(user: User, featureId: string, defaultValue: boolean): Promise<BKTEvaluationDetails<boolean>>;

numberVariationDetails(user: User, featureId: string, defaultValue: number): Promise<BKTEvaluationDetails<number>>;

objectVariationDetails(user: User, featureId: string, defaultValue: BKTValue): Promise<BKTEvaluationDetails<BKTValue>>;
```

</TabItem>
</Tabs>

#### Object

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
export interface BKTEvaluationDetails<T extends BKTValue> {
  readonly featureId: string;       // The ID of the feature flag.
  readonly featureVersion: number;  // The version of the feature flag.
  readonly userId: string;          // The ID of the user being evaluated.
  readonly variationId: string;     // The ID of the assigned variation.
  readonly variationName: string;   // The name of the assigned variation.
  readonly variationValue: T;       // The value of the assigned variation.
  readonly reason:
    | 'TARGET'        // Evaluated using individual targeting.
    | 'RULE'          // Evaluated using a custom rule.
    | 'DEFAULT'       // Evaluated using the default strategy.
    | 'CLIENT'        // The SDK could not get the evaluation; the default value was returned.
    | 'OFF_VARIATION' // Evaluated using the off variation.
    | 'PREREQUISITE'  // Evaluated using a prerequisite.
    | 'HOLDOUT';      // The user is held out by a holdout group, which is evaluated before the flag's own targeting.
}
```

</TabItem>
</Tabs>

:::info Holdout reason

`HOLDOUT` is part of the reason type from `v0.4.8`. See [Holdout groups](/experimentation/holdout-groups/measurement-and-results#minimum-sdk-versions).

:::

:::note

If the user ID or the feature flag ID is missing, the SDK returns the default value, and the `reason` is `DEFAULT`.

:::

#### Usage

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
const details = await client.booleanVariationDetails(
  {
    id: 'USER_ID',
    data: {}, // The user attributes are optional
  },
  'YOUR_FEATURE_FLAG_ID',
  false
);
if (details.variationValue) {
  // The Application code to show the new feature
} else {
  // The code to run when the feature is off
}
```

</TabItem>
</Tabs>

### Reporting custom events

This method lets you save user actions in your application as events. You can connect these events to metrics in the experiments or in the kill switch (auto operation) on the console UI.

In addition, you can pass a number value to the goal event. These values will sum and show as <br />`Value total` on the experiments console UI. This is useful if you have a goal event for tracking how much a user spent on your application buying items, etc.

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
client.track(
  user: {
    id: 'USER_ID',
    data: {}, // The user attributes are optional
  },
  goalId: 'YOUR_GOAL_ID',
  value: 10.50,
);
```

</TabItem>
</Tabs>

### Destroy client

This method will send all pending analytics events to the Bucketeer server as soon as possible and stop the workers. The application should call this before the application stops. Otherwise, the remaining events can be lost.

The destroy method accepts an optional timeout parameter (default: 30 seconds). For high-traffic applications with large event queues, you may need to increase this timeout.

:::warning
After calling `destroy()`, the client instance cannot be reused. You must create a new client instance if you need to continue using the SDK.
:::

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
// Basic usage with default 30-second timeout
await client.destroy();

// Custom timeout for high-traffic applications
await client.destroy({ timeout: 60000 }); // 60 seconds
```

</TabItem>
</Tabs>

### User attributes configuration

This feature will give you robust and granular control over what users can see on your application. You can add rules using these attributes on the console UI's feature flag's targeting tab. [See more](/feature-flags/creating-feature-flags/targeting#user-attributes).

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
import { User } from '@bucketeer/node-server-sdk';

const user = User({
  id: 'USER_ID',
  data: {
    app_version: '1.0.0',
    os_version: '11.0.0',
    device_model: 'pixel-5',
    language: 'english',
    genre: 'female'
  },
});
const showNewFeature = await client.getBoolVariation(user, 'YOUR_FEATURE_FLAG_ID', false);
```

</TabItem>
</Tabs>
