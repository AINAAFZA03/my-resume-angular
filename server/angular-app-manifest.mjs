
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: 'https://ainnaafza03.github.io/my-resume-angular/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/my-resume-angular"
  },
  {
    "renderMode": 2,
    "route": "/my-resume-angular/home"
  },
  {
    "renderMode": 2,
    "route": "/my-resume-angular/hobbies"
  },
  {
    "renderMode": 2,
    "route": "/my-resume-angular/contact"
  },
  {
    "renderMode": 2,
    "redirectTo": "/my-resume-angular",
    "route": "/my-resume-angular/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 678, hash: 'b37a6c8733ba36b09a6cbd9ec2e621040e49efb03e4d4a0c5b08eab6ef3c1045', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 952, hash: '3911f118675ad5dbb52978079d273e26dd706a1b66a433c9e373172d565ad60e', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 7292, hash: '3327715a62222d25dd927bba85f1507f05718f1c5deef887c7545c8e2dbeab0c', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'home/index.html': {size: 7292, hash: '3327715a62222d25dd927bba85f1507f05718f1c5deef887c7545c8e2dbeab0c', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)},
    'hobbies/index.html': {size: 7292, hash: '3327715a62222d25dd927bba85f1507f05718f1c5deef887c7545c8e2dbeab0c', text: () => import('./assets-chunks/hobbies_index_html.mjs').then(m => m.default)},
    'index.html': {size: 7292, hash: '3327715a62222d25dd927bba85f1507f05718f1c5deef887c7545c8e2dbeab0c', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-LZ6KYE75.css': {size: 1832, hash: 'mHhC09kh+zQ', text: () => import('./assets-chunks/styles-LZ6KYE75_css.mjs').then(m => m.default)}
  },
};
