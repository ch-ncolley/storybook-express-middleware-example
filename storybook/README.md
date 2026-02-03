## Things to investigate
- Typical Storybook use the asset tree to determine when to hot reload, since we're serving everything from an external server it doesnt seem to want to hot reload any changes apart from updates to the stories themselves.
- Do we even need webpack as a builder, could a custom simpler builder be made given that all our assets come from the external server?
- Could we remove the requirement to include the server id parameter by creating a custom indexer? (https://storybook.js.org/docs/api/main-config/main-config-indexers)
- Having the underlying Nunjucks code to generate what is previewed seems important and is not easy with this setup by default.
- Storybook UI seems to have some accessibility issues, some could be addressed by theming (https://storybook.js.org/docs/configure/user-interface/theming) others must be contributed back, the development team seems interested in addressing issues like these with issues on GitHub being actively worked on. This approach also importantly allows any interface to be used in case we want to remove storybook entirely.
