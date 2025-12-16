
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/portfolio-website/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/portfolio-website"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 2837, hash: 'b40fc18ffdff43646869a09d0f4c6894c8fda0eaa5994c0e16869165fa9fd571', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1031, hash: 'cf9eebc87e539ab262ed484faae4a78a32ae18274f49ca0c82f5d5e003703c8c', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 212699, hash: 'caa16173ec2b91cd8d69fb9134906e5f845c58431a03ebde217b1150da99cd73', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-D7DHAGQM.css': {size: 78618, hash: 'PhZkZwm8HP4', text: () => import('./assets-chunks/styles-D7DHAGQM_css.mjs').then(m => m.default)}
  },
};
