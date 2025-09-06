import { withModuleFederation } from '@nx/angular/module-federation';
import config from './module-federation.config';

/**
 * DTS Plugin is disabled in Nx Workspaces as Nx already provides Typing support for Module Federation
 * The DTS Plugin can be enabled by setting dts: true
 * Learn more about the DTS Plugin here: https://module-federation.io/configure/dts.html
 */
export default withModuleFederation(
  {
    ...config,
    /*
     * Remote overrides for production.
     * Each entry is a pair of a unique name and the URL where it is deployed.
     */
    remotes: [
      ['agent', 'http://localhost:4201/remoteEntry.mjs'],
      ['account', 'http://localhost:4202/remoteEntry.mjs'],
    ],
  },
  { dts: false }
);
