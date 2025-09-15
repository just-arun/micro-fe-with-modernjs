import { appTools, defineConfig } from '@modern-js/app-tools';
import { moduleFederationPlugin } from '@module-federation/modern-js';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';



// https://modernjs.dev/en/configure/app/usage
export default defineConfig({
  runtime: {
    router: true,
  },
  plugins: [
    appTools({
      bundler: 'rspack', // Set to 'webpack' to enable webpack
    }),
    moduleFederationPlugin(),
    // pluginModuleFederation({
    //   name: 'client1',
    //   exposes: {
    //     './Button': './src/components/Button/button.tsx',
    //   },
    //   shared: ['react', 'react-dom'],
    // }),
  ],
  server: {
    port: 3001
  }
});
