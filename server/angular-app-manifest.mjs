
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/portfolio2.0/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/portfolio2.0"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 2832, hash: 'cf070fb052b57aebd4958293ee6ea9141c52da785ec2119ca291cd97c8e28541', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1026, hash: '84e01a1f694b83d95a9ab189f0af03f372566610ab7934f945930cd7a5120e21', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 212694, hash: 'c715251089ccd3e1df0371e4a6ca25910bf8edf0cefdd6adce188dbef4483126', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-D7DHAGQM.css': {size: 78618, hash: 'PhZkZwm8HP4', text: () => import('./assets-chunks/styles-D7DHAGQM_css.mjs').then(m => m.default)}
  },
};
