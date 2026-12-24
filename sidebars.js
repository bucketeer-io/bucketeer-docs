/**
 * Creating a sidebar enables you to:
  - create an ordered group of docs
  - render a sidebar for each doc of that group
  - provide next/previous navigation

  The sidebars can be generated from the filesystem, or explicitly defined here.

  Create as many sidebars as you want.
 */

// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */

const sidebars = {
  docs: [
    {
      type: 'doc',
      id: 'bucketeer-docs',
      label: 'Bucketeer Docs',
      className: 'sidebar-core',
    },
    {
      type: 'html',
      value: "<span class='sidebar-title'>Getting started</span>",
      defaultStyle: true,
    },
    {
      type: 'doc',
      id: 'getting-started/introduction',
      label: 'Introduction',
      className: 'sidebar-overview',
    },
    {
      type: 'doc',
      id: 'getting-started/system-overview',
      label: 'System Overview',
      className: 'sidebar-server',
    },
    {
      type: 'doc',
      id: 'getting-started/create-an-account',
      label: 'Invite a Member',
      className: 'sidebar-account',
    },
    {
      type: 'doc',
      id: 'getting-started/bucketeer-dashboard',
      label: 'Bucketeer Dashboard',
      className: 'sidebar-bucketeer-dashboard',
    },
    {
      type: 'doc',
      id: 'getting-started/ai-assistant',
      label: 'AI Assistant',
      className: 'sidebar-ai-assistant',
    },
    {
      type: 'category',
      label: "Quickstart",
      link: {
        type: 'doc',
        id: 'getting-started/quickstart/index',
      },
      className: 'sidebar-quickstart',
      items: [
        'getting-started/quickstart/create-an-api-key',
        'getting-started/quickstart/create-your-first-flag',
        'getting-started/quickstart/integrate-bucketeer'
      ],
    },
    {
      type: 'doc',
      id: 'getting-started/bucketeer-vocabulary',
      label: 'Bucketeer Vocabulary',
      className: 'sidebar-vocabulary',
    },
    // {
    //   type: 'doc',
    //   id: 'get-your-credentials',
    //   label: 'Get Your Credentials',
    //   className: 'sidebar-get-your-credentials',
    // },
    // {
    //   type: 'doc',
    //   id: 'bucketeer-dashboard',
    //   label: 'Bucketeer Dashboard',
    //   className: 'sidebar-bucketeer-dashboard',
    // },
    // {
    //   type: 'doc',
    //   id: 'choose-an-sdk',
    //   label: 'Choose An SDK',
    //   className: 'sidebar-choose-an-sdk',
    // },
    // {
    //   type: 'doc',
    //   id: 'integrate-bucketeers',
    //   label: 'Integrate Bucketeers',
    //   className: 'sidebar-integrate-bucketeers',
    // },
    // {
    //   type: 'doc',
    //   id: 'feature-flags',
    //   label: 'Feature Flags',
    //   className: 'sidebar-feature-flags',
    // },
    {
      type: 'html',
      value: "<span class='sidebar-title'>feature flags</span>",
      defaultStyle: true,
    },
    {
      type: 'doc',
      id: 'feature-flags/index',
      label: 'Overview',
      className: 'sidebar-overview',
    },
    {
      type: 'category',
      label: 'Creating Feature Flags',
      className: 'sidebar-creating-feature-flags',
      items: [
        'feature-flags/creating-feature-flags/create-feature-flag',
        {
          type: 'category',
          label: 'Targeting',
          link: {
            type: 'doc',
            id: 'feature-flags/creating-feature-flags/targeting/targeting',
          },
          items: [
            'feature-flags/creating-feature-flags/targeting/prerequisites',
            'feature-flags/creating-feature-flags/targeting/individual-targeting',
            'feature-flags/creating-feature-flags/targeting/custom-rules',
            'feature-flags/creating-feature-flags/targeting/default-rule',
          ],
        },
        'feature-flags/creating-feature-flags/evaluations',
        'feature-flags/creating-feature-flags/variations',
        {
          type: 'category',
          label: 'Auto Operation',
          link: {
            type: 'doc',
            id: 'feature-flags/creating-feature-flags/auto-operation/auto-operation',
          },
          items: [
            'feature-flags/creating-feature-flags/auto-operation/schedule',
            'feature-flags/creating-feature-flags/auto-operation/rollout',
            'feature-flags/creating-feature-flags/auto-operation/event-rate',
          ],
        },
        'feature-flags/creating-feature-flags/trigger',
        {
          type: 'category',
          label: 'Code Reference',
          link: {
            type: 'doc',
            id: 'feature-flags/code-reference/index',
          },
          items: [
            'feature-flags/code-reference/configuration',
            'feature-flags/code-reference/scan-results'
          ],
        },
        'feature-flags/creating-feature-flags/history',
        'feature-flags/creating-feature-flags/settings'
      ],
    },
    {
      type: 'doc',
      id: 'feature-flags/debugger',
      label: 'Debugger',
      className: 'sidebar-debugger',
    },
    {
      type: 'doc',
      id: 'feature-flags/segments',
      label: 'User Segments',
      className: 'sidebar-segments',
    },
    {
      type: 'doc',
      id: 'feature-flags/insights',
      label: 'Insights',
      className: 'sidebar-insights',
    },
    {
      type: 'doc',
      id: 'feature-flags/audit-logs',
      label: 'Audit Logs',
      className: 'sidebar-audit-logs',
    },


    {
      type: 'html',
      value: "<span class='sidebar-title'>Experimentation</span>",
      defaultStyle: true,
    },
    {
      type: 'doc',
      id: 'experimentation/goals',
      label: 'Goals',
      className: 'sidebar-goals',
    },
    {
      type: 'category',
      label: 'Experiments',
      className: 'sidebar-testing-with-flags',
      link: {
        type: 'doc',
        id: 'experimentation/index',
      },
      items: [
        'experimentation/experiments',
        'experimentation/iterations',
        'experimentation/using-experiments',
      ],
    },
    {
      type: 'category',
      label: 'Holdout groups',
      className: 'sidebar-holdout-groups',
      link: {
        type: 'doc',
        id: 'experimentation/holdout-groups/index',
      },
      items: [
        'experimentation/holdout-groups/create-and-manage',
        'experimentation/holdout-groups/measurement-and-results',
        'experimentation/holdout-groups/coverage-and-operations',
        'experimentation/holdout-groups/effects-on-other-features',
      ],
    },
    {
      type: 'html',
      value: "<span class='sidebar-title'>Organization Settings</span>",
      defaultStyle: true,
    },
    {
      type: 'doc',
      id: 'organization-settings/index',
      label: 'Overview',
      className: 'sidebar-organization-settings',
    },
    {
      type: 'category',
      label: 'General',
      className: 'sidebar-organization-general',
      collapsible: true,
      collapsed: false,
      items: [
        'organization-settings/settings',
        'organization-settings/projects',
        'organization-settings/environments',
      ],
    },
    {
      type: 'category',
      label: 'Access',
      className: 'sidebar-organization-access',
      collapsible: true,
      collapsed: false,
      items: [
        'organization-settings/members',
        'organization-settings/api-keys',
      ],
    },
    {
      type: 'category',
      label: 'Integration',
      className: 'sidebar-organization-integration',
      collapsible: true,
      collapsed: false,
      items: [
        {
          type: 'doc',
          id: 'organization-settings/slack',
          label: 'Slack',
        },
        {
          type: 'doc',
          id: 'organization-settings/fcm',
          label: 'FCM',
        },
      ],
    },
    // {
    //   type: 'doc',
    //   id: 'feature-flags-integration',
    //   label: 'Feature Flags Integration',
    //   className: 'sidebar-feature-flags-integration',
    // },
    {
      type: 'html',
      value: "<span class='sidebar-title'>SDKs & Providers</span>",
      defaultStyle: true,
    },
    {
      type: 'doc',
      id: 'sdk/overview',
      label: 'Overview',
      className: 'sidebar-overview',
    },
    {
      type: 'category',
      label: 'Client',
      className: 'sidebar-client',
      items: [
        'sdk/client-side/android/index',
        'sdk/client-side/ios/index',
        'sdk/client-side/flutter/index',
        'sdk/client-side/javascript/index',
        'sdk/client-side/react/index',
        'sdk/client-side/react-native/index',
      ],
    },
    {
      type: 'category',
      label: 'Server',
      className: 'sidebar-server',
      items: [
        'sdk/server-side/go/index',
        'sdk/server-side/node-js/index',
      ],
    },
    {
      type: 'category',
      label: 'OpenFeature Providers',
      className: 'sidebar-client',
      items: [
        'open-feature/android/index',
        'open-feature/ios/index',
        'open-feature/javascript/index',
        'open-feature/react/index',
        'open-feature/react-native/index',
        'open-feature/go/index',
        'open-feature/node-js/index',
      ],
    },
    {
      type: 'html',
      value: "<span class='sidebar-title'>Developer Tools</span>",
      defaultStyle: true,
    },
    {
      type: 'doc',
      id: 'integration/http-api',
      label: 'HTTP API',
      className: 'sidebar-http-api',
    },


    {
      type: 'html',
      value: "<span class='sidebar-title'>Best practices</span>",
      defaultStyle: true,
    },
    {
      type: 'doc',
      id: 'best-practices/optimize-bucketeer-with-tags',
      label: 'Optimize with Tags',
      className: 'sidebar-contributing',
    },
    {
      type: 'doc',
      id: 'best-practices/lifecycle',
      className: 'sidebar-contributing',
    },
    {
      type: 'html',
      value: "<span class='sidebar-title'>Contribution</span>",
      defaultStyle: true,
    },
    {
      type: 'doc',
      id: 'contribution-guide/contributing',
      label: 'Contributing',
      className: 'sidebar-contributing',
    },
    {
      type: 'category',
      label: 'Documentation Style',
      link: {
        type: 'doc',
        id: 'contribution-guide/documentation-style/index',
      },
      className: 'sidebar-documentation-style-guide',
      items: [
        'contribution-guide/documentation-style/consistency',
        'contribution-guide/documentation-style/voice-and-tone',
        'contribution-guide/documentation-style/formatting-and-organization',
        'contribution-guide/documentation-style/language-and-grammar',
        'contribution-guide/documentation-style/punctuation',
        'contribution-guide/documentation-style/ui-elements-and-interaction',
        'contribution-guide/documentation-style/links',
        'contribution-guide/documentation-style/code-elements',
        'contribution-guide/documentation-style/command-line-syntax',
      ],
    },
  ],
  changelog: [
    {
      type: 'doc',
      id: 'changelog/changelog',
      label: 'Overview',
      className: 'sidebar-overview',
    },
    {
      type: 'doc',
      id: 'changelog/core',
      label: 'Core',
      className: 'sidebar-core',
    },
    {
      type: 'html',
      value: "<span class='sidebar-title'>Client</span>",
      defaultStyle: true,
    },
    {
      type: 'doc',
      id: 'changelog/client-side/android',
      label: 'Android',
      className: 'sidebar-android',
    },
    {
      type: 'doc',
      id: 'changelog/client-side/ios',
      label: 'iOS',
      className: 'sidebar-ios',
    },
    {
      type: 'doc',
      id: 'changelog/client-side/javascript',
      label: 'JavaScript',
      className: 'sidebar-javascript',
    },
    {
      type: 'doc',
      id: 'changelog/client-side/flutter',
      label: 'Flutter',
      className: 'sidebar-flutter',
    },
    /*{
      type: 'category',
      label: 'Client',
      collapsible: false,
      className: 'sidebar-client changelog-sidebar-category',
      items: [
        'changelog/client-side/android',
        'changelog/client-side/ios',
        'changelog/client-side/javascript',
      ],
    },*/
    {
      type: 'html',
      value: "<span class='sidebar-title'>Server</span>",
      defaultStyle: true,
    },
    {
      type: 'doc',
      id: 'changelog/server-side/go',
      label: 'Go',
      className: 'sidebar-go',
    },
    {
      type: 'doc',
      id: 'changelog/server-side/node-js',
      label: 'Node JS',
      className: 'sidebar-nodejs',
    },
  ]
}

module.exports = sidebars;
