/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "fd69274981308982dbf16073f432e446"
  }, {
    "url": "pwa-512x512.png",
    "revision": "b3dd40a6e5244288fcc50ae66471031d"
  }, {
    "url": "pwa-192x192.png",
    "revision": "96f2c6aad1446bd9ba3b60712741833d"
  }, {
    "url": "index.html",
    "revision": "7ac9c921fce89d5d22c286aa9cccc62c"
  }, {
    "url": "icon.svg",
    "revision": "e5f7c32871a32f2ae45e420de5fb780c"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "4ac3c04b6d43dfc8abb82d02c6b86574"
  }, {
    "url": "src/assets/images/splash_skyline_backdrop_1797355564176.jpg",
    "revision": "a6bba6933346a824c603e2e76d6a525e"
  }, {
    "url": "src/assets/images/insaat_krali_app_icon_1797355563734.jpg",
    "revision": "19fcd2883c7bd3f02e6fb6a2f059f689"
  }, {
    "url": "src/assets/images/city_panorama_hq_1797066800930.jpg",
    "revision": "ddf3eff86fa79f4af8b7283edad983b1"
  }, {
    "url": "src/assets/images/casino_vip_banner_1797151373126.jpg",
    "revision": "f102c55251f8ac880912862d3e561e55"
  }, {
    "url": "src/assets/images/casino_table_mahogany_1797157924769.jpg",
    "revision": "6f544c226f7ca8027f4fa67b9fe8164b"
  }, {
    "url": "src/assets/images/casino_felt_table_1797151373072.jpg",
    "revision": "10b2add3bf267b7985800990058faaac"
  }, {
    "url": "src/assets/images/casino_croupier_vip_1797157924950.jpg",
    "revision": "fdbbd6d126922708646fc166d681b69a"
  }, {
    "url": "src/assets/images/card_sehir_3d_1797066803100.jpg",
    "revision": "3d5ca88cc2e92e36b4d9080b1b80cf19"
  }, {
    "url": "src/assets/images/card_kolej_3d_1797066803424.jpg",
    "revision": "e8cde47eae8370374107c5b18acdd3b0"
  }, {
    "url": "src/assets/images/card_havalimani_3d_1797066802973.jpg",
    "revision": "8974ed3360ae86355d6c4ac809eb32be"
  }, {
    "url": "src/assets/images/card_hastane_3d_1797066804707.jpg",
    "revision": "4e30f637b935018d11b04404f82f69bb"
  }, {
    "url": "src/assets/images/card_apartman_3d_1797066802182.jpg",
    "revision": "15e9b8b9ad4821bce6dbfcabc2a26461"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/index-r9x5s9bA.css",
    "revision": null
  }, {
    "url": "assets/index-QeL6C4T0.js",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "4ac3c04b6d43dfc8abb82d02c6b86574"
  }, {
    "url": "icon.svg",
    "revision": "e5f7c32871a32f2ae45e420de5fb780c"
  }, {
    "url": "pwa-192x192.png",
    "revision": "96f2c6aad1446bd9ba3b60712741833d"
  }, {
    "url": "pwa-512x512.png",
    "revision": "b3dd40a6e5244288fcc50ae66471031d"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "fd69274981308982dbf16073f432e446"
  }, {
    "url": "manifest.webmanifest",
    "revision": "23ba17b459957c32b2be8915cf3c3f7d"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
