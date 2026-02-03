import { componentsDirectory } from "../config.js";

/** @type { import('@storybook/server-webpack5').StorybookConfig } */
const config = {
  stories: [componentsDirectory + "/**/*.stories.yaml"],
  framework: "@storybook/server-webpack5",
  addons: [
    "@storybook/addon-a11y"
  ],
  core: {
    // Disables telemetry: https://storybook.js.org/docs/configure/telemetry
    disableTelemetry: true,
    // https://storybook.js.org/docs/api/main-config/main-config-core#disablewhatsnewnotifications
    disableWhatsNewNotifications: true,

    disableWebpackDefaults: true,
  },
  features: {
    // Disable features that are not useful for when server rendering
    actions: false, // https://storybook.js.org/docs/essentials/actions
    interactions: false, // https://storybook.js.org/docs/writing-tests/interaction-testing#debugging-interaction-tests
    backgrounds: false, // https://storybook.js.org/docs/essentials/backgrounds
  },
  // refs: {
  //   'design-system': {
  //     title: 'Storybook Design System',
  //     url: 'http://localhost:1234',
  //     expanded: false, // Optional, true by default,
  //     sourceUrl: 'https://github.com/storybookjs/storybook', // Optional
  //   },
  // },
};

export default config;
