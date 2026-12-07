---
title: JavaScript
slug: /sdk/client-side/javascript
toc_max_heading_level: 4
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

This category contains topics explaining how to configure Bucketeer's JavaScript SDK.

:::tip JavaScript SDK Version (Stable)

Bucketeer JavaScript SDK has reached the production stage, offering you a stable and reliable experience.

:::

## Getting started

Before starting, ensure that you follow the [Getting Started](/getting-started) guide.

### Installing dependency

Install the dependency in your application.

<Tabs>
<TabItem value="npm" label="npm">

```sh showLineNumbers
npm install @bucketeer/js-client-sdk
```

</TabItem>
<TabItem value="yarn" label="Yarn">

```sh showLineNumbers
yarn add @bucketeer/js-client-sdk
```

</TabItem>
</Tabs>

### Importing client

Import the Bucketeer client into your application code.

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
import { BKTClient, getBKTClient, defineBKTConfig, defineBKTUser, initializeBKTClient } from '@bucketeer/js-client-sdk';
```

</TabItem>
</Tabs>

### Configuring client

Configure the SDK config and user configuration.

:::info

The **featureTag** setting is the tag you configure when creating a Feature Flag. It will evaluate all the Feature Flags in the environment when it is not configured.

**We strongly recommend** using tags to speed up the evaluation process and reduce the cache size in the client.

:::

All the settings in the example below are required.

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
const config = defineBKTConfig({
  apiKey: 'YOUR_API_KEY',
  apiEndpoint: 'YOUR_API_URL',
  featureTag: 'YOUR_FEATURE_TAG', // Optional
  appVersion: 'YOUR_APP_VERSION',
});

const user = defineBKTUser({
  id: 'USER_ID'
});
```

</TabItem>
</Tabs>

:::info Custom configuration

Depending on your use, you may want to change the optional configurations available.

- **pollingInterval** - Minimum 60 seconds. Default is 10 minutes (In Milliseconds)
- **eventsFlushInterval** - Default is 10 seconds (In Milliseconds)
- **eventsMaxQueueSize** - Default is 50 events
- **enableAutoPageLifecycleFlush** - Automatically flush events when page is hidden or closed. Default is `true`
- **enableStreaming** - Apply flag changes as soon as they happen, instead of checking the server on a schedule (see `pollingInterval`). Default is `false`. [See more](#real-time-updates-with-streaming)
- **storageKeyPrefix** - Default is empty
- **userAgent** - Default is `window.navigator.userAgent`
- **fetch** - Default is `globalThis.fetch`
:::

:::note

The Bucketeer SDK doesn't save the user data. The Application must save and set it when initializing the client SDK.

:::

### Initializing client

Initialize the client by passing the configurations in the previous step.

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
await initializeBKTClient(config, user);
const client = getBKTClient();
```

</TabItem>
</Tabs>

:::info Default timeout

The initialize process default timeout is **5 seconds**.<br />
Once initialization is finished, all the requests in the SDK use a timeout of **30 seconds**.

:::

If you want to use the feature flag on Splash or Main views, the SDK cache may be old or not exist and may not have enough time to fetch the variations from the Bucketeer server. In this case, we recommend using the `Promise` returned from the initialize method. The Promise rejects with `BKTException` when something goes wrong.

:::info Initialization Timeout error

During the initialization process, errors **are not** related to the initialization itself. Instead, they arise from a timeout request, indicating the variations data from the server weren't received. Therefore, the SDK will work as usual and update the variations on the next [polling](javascript#polling) request, or when a [real-time update](javascript#real-time-updates-with-streaming) arrives.

:::

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
const timeout = 2000 // Default is 5 seconds (In milliseconds)
const initialFetchPromise = initializeBKTClient(config, user, timeout);
initialFetchPromise
  .then(() => {
    const client = getBKTClient();
    const showNewFeature = client?.booleanVariation('YOUR_FEATURE_FLAG_ID', false);
    if (showNewFeature) {
        // The Application code to show the new feature
    } else {
        // The code to run when the feature is off
    }
  })
  .catch((error) => {
    // Handle the error when there is no cache or the cache is not updated
  });
```

</TabItem>
</Tabs>

#### Polling

By default, initializing the client starts polling the Bucketeer server for the latest evaluations in the background, using the interval set by `pollingInterval`. JavaScript SDK **does not support** Background fetch.

Polling also runs as a fallback when [real-time updates](#real-time-updates-with-streaming) are enabled but the real-time connection isn't available.

#### Polling retry behavior

The Bucketeer SDK regularly polls the latest evaluations from the server based on the pollingInterval parameter. By default, the `pollingInterval` is set to 10 minutes, but you can adjust it to suit your needs.

If a polling request fails, the SDK initiates a retry procedure. The SDK attempts a new polling request every minute up to 5 times. If all five retry attempts fail, the SDK sends a new polling request once the `pollingInterval` time elapses. The table below shows this scenario:

<div className="center-table">
<table>
<thead>
  <tr>
    <th>Polling Time</th>
    <th>Retry Time</th>
    <th>Request Status</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>10:00</td>
    <td>-</td>
    <td>Fail</td>
  </tr>
  <tr>
    <td>- </td>
    <td>10:01</td>
    <td>Fail</td>
  </tr>
  <tr>
    <td>- </td>
    <td>10:02</td>
    <td>Fail</td>
  </tr>
  <tr>
    <td>- </td>
    <td>10:03</td>
    <td>Fail</td>
  </tr>
  <tr>
    <td>-</td>
    <td>10:04</td>
    <td>Fail</td>
  </tr>
  <tr>
    <td>-</td>
    <td>10:05</td>
    <td>Fail</td>
  </tr>
  <tr>
    <td>10:10</td>
    <td>-</td>
    <td>Successful</td>
  </tr>
</tbody>
</table>
</div>

The polling counter, which uses the `pollingInterval` information, resets in case of a successful retry. The table below shows the described scenario.

<div className="center-table">
<table>
<thead>
  <tr>
    <th>Polling Time</th>
    <th>Retry Time</th>
    <th>Request status</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>10:00</td>
    <td>-</td>
    <td>Fail</td>
  </tr>
  <tr>
    <td>- </td>
    <td>10:01</td>
    <td>Successful</td>
  </tr>
  <tr>
    <td>10:11</td>
    <td>-</td>
    <td>Successful</td>
  </tr>
</tbody>
</table>
</div>

### Handling exceptions

While most of the time error is handled internally, some methods throw `BKTException` when something goes wrong.  
Those methods are:

- **`initializeBKTClient()`**
- **`BKTClient#fetchEvaluations()`**
- **`BKTClient#flush()`**

These methods return `Promise` and might reject with `BKTException`, so you should make sure to catch the error.

## Supported features

### Evaluating user

The variation method determines whether or not a feature flag is enabled for a specific user.<br />
To check which variation a specific user will receive, you can use the client like below.

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
const showNewFeature = client?.booleanVariation('YOUR_FEATURE_FLAG_ID', false);
if (showNewFeature) {
    // The Application code to show the new feature
} else {
    // The code to run when the feature is off
}
```

</TabItem>
</Tabs>

:::note

The variation method will return the default value if the feature flag is missing in the SDK.

:::

### Variation types

The Bucketeer SDK supports the following variation types.

:::caution Deprecated

The `jsonVariation` interface is deprecated. Please use the `objectVariation` instead.

:::

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
booleanVariation(featureId: string, defaultValue: boolean): Promise<boolean>;

stringVariation(featureId: string, defaultValue: string): Promise<string>;

numberVariation(featureId: string, defaultValue: number): Promise<number>;

// The returned value will be either a BKTJsonObject or a BKTJsonArray. If no result is found, it will return the provided `defaultValue`, which can be of any type within `BKTValue`.
objectVariation(featureId: string, defaultValue: BKTValue):Promise<BKTValue>;
```

</TabItem>
</Tabs>

### Getting evaluation details

The following methods will return the **evaluation details** for a specific feature flag. If the feature flag is missing in the SDK's cache, or its value cannot be converted to the requested type, the SDK returns the default value, and the variable `reason` value will be `ERROR_FLAG_NOT_FOUND` or `ERROR_WRONG_TYPE`.

This is useful if you use another A/B Test solution with Bucketeer and need to know the variation name, reason, and other information.


:::caution Deprecated

The `evaluationDetails` interface is deprecated. Please use the following [interfaces](#interfaces).

:::

#### Interfaces

<Tabs>
  <TabItem value="js" label="JavaScript">

```js showLineNumbers
interface BKTClient {
  booleanVariationDetails: (
    featureId: string,
    defaultValue: boolean
  ) => BKTEvaluationDetails<boolean>;

  stringVariationDetails: (
    featureId: string,
    defaultValue: string
  ) => BKTEvaluationDetails<string>;

  numberVariationDetails: (
    featureId: string,
    defaultValue: number
  ) => BKTEvaluationDetails<number>;

  objectVariationDetails: (
    featureId: string,
    defaultValue: BKTValue
  ) => BKTEvaluationDetails<BKTValue>;
}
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
    // Successful evaluations
    | 'TARGET'        // Evaluated using individual targeting.
    | 'RULE'          // Evaluated using a custom rule.
    | 'DEFAULT'       // Evaluated using the default strategy.
    | 'OFF_VARIATION' // Evaluated using the off variation.
    | 'PREREQUISITE'  // Evaluated using a prerequisite.
    | 'HOLDOUT'       // The user is held out by a holdout group, which is evaluated before the flag's own targeting.
    // Error evaluations: the default value was returned
    | 'ERROR_NO_EVALUATIONS'                // No evaluations were performed.
    | 'ERROR_FLAG_NOT_FOUND'                // The specified feature flag was not found.
    | 'ERROR_WRONG_TYPE'                    // The variation type does not match the expected type.
    | 'ERROR_USER_ID_NOT_SPECIFIED'         // The user ID was not specified.
    | 'ERROR_FEATURE_FLAG_ID_NOT_SPECIFIED' // The feature flag ID was not specified.
    | 'ERROR_EXCEPTION'                     // An unexpected error occurred during evaluation.
    | 'ERROR_CACHE_NOT_FOUND'               // The cache is not ready after SDK initialization.
    /** @deprecated Use the error reasons above instead. */
    | 'CLIENT';
}
```

  </TabItem>
</Tabs>

:::info Error reasons

The `ERROR_` reasons are available from `v2.6.0`. Earlier versions return `CLIENT` when the feature flag is missing in the SDK's cache or its value cannot be converted to the requested type.

:::

:::info Holdout reason

`HOLDOUT` is part of the reason type from `v2.8.0`. See [Holdout groups](/experimentation/holdout-groups/measurement-and-results#minimum-sdk-versions).

:::

#### Usage

<Tabs>
  <TabItem value="js" label="JavaScript">

```js showLineNumbers
const showNewFeature = client?.booleanVariationDetails("YOUR_FEATURE_FLAG_ID", false);
if (showNewFeature.variationValue) {
  // The Application code to show the new feature
} else {
  // The code to run when the feature is off
}
```

  </TabItem>
</Tabs>

### Updating user evaluations

Depending on the use case, you may need to ensure the evaluations in the SDK are up to date before requesting the variation.

The fetch method uses the following parameter. Make sure to wait for its completion.

- **Timeout** - Default is 30 seconds (In milliseconds)

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
const timeout = 5000; // Optional. Default is 30 seconds (In milliseconds)

await client?.fetchEvaluations(timeout);
```

</TabItem>
</Tabs>

### Real-time updates with streaming

By default, the SDK checks the Bucketeer server for flag changes on a schedule set by `pollingInterval`. This is called polling, so a change can take a while to reach your app.

With real-time updates, the SDK keeps a connection open to the Bucketeer server, and the server sends each flag change as soon as it happens. This connection uses [Server-Sent Events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events) (SSE).

Real-time updates require the JavaScript client SDK `v2.7.0` or later. If you self-host Bucketeer, your backend must be `v2.3.0` or later.

To enable it, set `enableStreaming` to `true` when configuring the client.

Real-time updates also require a `featureTag`. Without one, the server refuses the real-time connection, and the SDK keeps polling instead.

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
const config = defineBKTConfig({
  apiKey: 'YOUR_API_KEY',
  apiEndpoint: 'YOUR_API_URL',
  featureTag: 'YOUR_FEATURE_TAG',
  appVersion: 'YOUR_APP_VERSION',
  enableStreaming: true,
});
```

</TabItem>
</Tabs>

While the real-time connection is working, the SDK doesn't need to poll, so it stops. If the connection drops, the SDK reconnects automatically, waiting a little longer before each attempt.

If the connection can't be restored after a while, the SDK fetches the latest evaluations right away and goes back to polling, while it keeps trying to restore the real-time connection in the background. Polling stops again once the connection is back.

If real-time updates can't be used, for example because the API key is invalid, the SDK logs a warning and keeps polling for the rest of the client's lifetime. To try again, call [destroy](#destroying-client) and initialize the client again.

[Evaluation update listeners](#listening-to-evaluation-updates) are also called when a real-time update arrives.

### Reporting custom events

This method lets you save user actions in your application as events. You can connect these events to metrics in the experiments console UI.

In addition, you can pass a double value to the goal event. These values will sum and show as <br />`Value total` on the experiments console UI. This is useful if you have a goal event for tracking how much a user spent on your application buying items, etc.

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
client?.track("YOUR_GOAL_ID", 10.50);
```

</TabItem>
</Tabs>

### Flushing events

This method will send all pending analytics events to the Bucketeer server as soon as possible. This process is asynchronous, so it returns before it is complete.

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
await client?.flush();
```

</TabItem>
</Tabs>

:::note

The SDK automatically flushes events every **10 seconds** in the background. Additionally, events are automatically flushed when the page is hidden or closed (using `pagehide` and `visibilitychange` events) to prevent data loss during navigation or tab switches.

You can disable the automatic page lifecycle flushing by setting `enableAutoPageLifecycleFlush: false` in the SDK configuration if you prefer to manually control when events are sent.

:::

### User attributes configuration

This feature will give you robust and granular control over what users can see on your application. You can add rules using these attributes on the console UI's feature flag's targeting tab. [See more](#).

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
const attributes = {
  app_version: '1.0.0',
  os_version: '11.0.0',
  device_model: 'pixel-5',
  language: 'english',
  genre: 'female'
};

const user = defineBKTUser({
  id: 'USER_ID',
  customAttributes: attributes
});

await initializeBKTClient(config, user);
```

</TabItem>
</Tabs>

### Updating user attributes

This method will update all the current user attributes. This is useful in case the user attributes update dynamically on the application after initializing the SDK.

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
const attributes = {
  app_version: '1.0.0',
  os_version: '11.0.0',
  device_model: 'pixel-5',
  language: 'english',
  genre: 'female'
};

client?.updateUserAttributes(attributes);
```

</TabItem>
</Tabs>

:::caution

This updating method will override the current data.

:::

If [real-time updates](#real-time-updates-with-streaming) are active, updating the attributes also reopens the real-time connection, so the server evaluates the new attributes right away. Otherwise, including after a permanent streaming failure, the change is picked up on the next polling request.

:::note

If you self-host Bucketeer, correctly re-evaluating flags that use targeting rules on reconnect requires a release later than `v2.3.0`. On `v2.3.0` or earlier, those flags may keep their previous variation. To refresh them, call [fetchEvaluations](#updating-user-evaluations) right after `updateUserAttributes()` resolves.

:::

### Getting user information

This method will return the current user configured in the SDK. This is useful when you want to check the current user id and attributes before updating them through [updateUserAttributes](#getting-user-information).

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
const user = client?.currentUser();
```

</TabItem>
</Tabs>

### Listening to evaluation updates

The SDK can notify when the evaluation is updated.
The listener can detect polling, [real-time updates](#real-time-updates-with-streaming), and manual fetching.

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
// Returned value is used when you want to remove listener
const key = client?.addEvaluationUpdateListener(() => {
  const showNewFeature = client?.booleanVariation("YOUR_FEATURE_FLAG_ID", false)
  if (showNewFeature) {
      // The Application code to show the new feature
  } else {
      // The code to run when the feature is off
  }
});

// Remove a listener associated with the key
client?.removeEvaluationUpdateListener(key);

// Remove all listeners
client?.clearEvaluationUpdateListeners();
```

</TabItem>
</Tabs>

### Destroying client

There are cases you might want to switch the user ID or reduce resources when the application is in the background.<br />
For those cases, you can call the destroy function, which will clear the client instance.

<Tabs>
<TabItem value="js" label="JavaScript">

```js showLineNumbers
import { destroyBKTClient } from '@bucketeer/js-client-sdk';

destroyBKTClient();
```

</TabItem>
</Tabs>

:::tip

If you want to switch the user ID, please call the [flush](#flushing-events) interface before calling the destroy, so that all the pending events can be sent before clearing the client instance, then call the [initialize](#initializing-client) interface with the new user information.

:::
