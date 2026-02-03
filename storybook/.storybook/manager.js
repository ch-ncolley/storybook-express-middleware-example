import { create } from 'storybook/theming';
import { addons } from 'storybook/manager-api';

const theme = create({
  brandTitle: 'Component Guide'
});

addons.setConfig({
  theme,
});
