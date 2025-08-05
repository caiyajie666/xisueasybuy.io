'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "5e8bae0ca198dbc34fdc54f05e1da036",
"version.json": "6465c5748af850ea4db12524c8d90342",
"index.html": "3b517b555acb4d32cf58eeeb1a888187",
"/": "3b517b555acb4d32cf58eeeb1a888187",
"main.dart.js": "93f4f2d2a273edf3c576fbac2994eb6d",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"manifest.json": "bd12346d55840f575e5c4d564b74c723",
"assets/images/shopping_cart.png": "377162089263c51ba6d0ca04efbc0464",
"assets/images/prize_draw.png": "a6b345fbbc200448ac171ac7219d80de",
"assets/images/more3.png": "d0d5428d27cb18e11cc37c89e0ee2c95",
"assets/images/home_icon3.png": "ca284ff94f9e6dae51c8020426eaed27",
"assets/images/understand.png": "c9e6912f29ce5b09dd5cd0716517dc5a",
"assets/images/delete_address.png": "16a99ad9d09edc8f5d1ca78095df2a7e",
"assets/images/express_icon.png": "92e64b2bc90d2c4f39e8854ad5249130",
"assets/images/delivery_address.png": "9c9ffb222d67eb5513dbc40110745dcf",
"assets/images/mine_false.png": "2b63ada110b26b230ad24cbf7a2781cc",
"assets/images/warning.png": "6d15d6a42fd488d401564a54924a0f76",
"assets/images/midautumnfestivalactivity.png": "ed85747bb374f7d5c736db7f0c3320eb",
"assets/images/scan_dark.png": "94bab8aa97506e3c7cca11c93a909027",
"assets/images/zhuan_title.png": "93669f1beeafec6a5ece94c55449f999",
"assets/images/empty_collection.png": "35ede286d7075de2b5e7afa04ac82ac0",
"assets/images/home_icon2.png": "17182be8001799da9d54792e4c529ed8",
"assets/images/more2.png": "fd55aa3a3c320a0b39595eca69d43c0e",
"assets/images/no_message.png": "df451afed4614570c29273f6b925cf81",
"assets/images/share_light.png": "d987f8cdc727dc1b9ad9a922c7e20411",
"assets/images/home_icon1.png": "dbdb93f9af8d47046475664e83381052",
"assets/images/system_notice_icon.png": "ab137f7415d8343a938e9b0bd614add8",
"assets/images/home_message_icon.png": "96caaea2a32d67a33e5bb93af86d7380",
"assets/images/labor_back.png": "980abf1d60cb12715c3271c137dfa3ba",
"assets/images/collect_day.png": "87c5ff6a7b5921e63e27caf40edbced2",
"assets/images/close_red.png": "29d27f87d3f6980842b0b9cc1c86741b",
"assets/images/loading_icon.png": "e5c2e416709d56500027252698491c49",
"assets/images/my_promotion.png": "7765de6d0393e2cb14693d5968e83f55",
"assets/images/ascending_order_true.png": "947a3ff4d723f019d9a1ca907b773ab9",
"assets/images/novice_guide.png": "c914fcd7106ca0a801997409bf73cdca",
"assets/images/look_over_false.png": "412cb1882023cc14646270a8bedd951e",
"assets/images/descending_order_false.png": "f6fa5fa788b2fcd0a6243bc8925365e0",
"assets/images/obligation.png": "bba30173758bd835d1c89a36674c00e0",
"assets/images/placeholder_map.png": "fee9458c29cdccf10af7ec01155dc7f0",
"assets/images/photo_album.png": "effd8902f4fd4dc51b8877a14a59bad6",
"assets/images/reload_day.png": "fcd8dba9b8aca274e46b04283c3059ff",
"assets/images/delete_icon.png": "f19e9df219f2b0e6a5da5277848729be",
"assets/images/login_bottom_back.png": "851a151cc8472ca1105045e926b17794",
"assets/images/bootstrap_3.png": "e22c154bb123712238ee38d8df9a3897",
"assets/images/bootstrap_2.png": "c3421f2b8b40f289fd58526b81e004ae",
"assets/images/luncher.png": "5ce3f95c20de94df92ed09425f52f4df",
"assets/images/home_page_true.png": "08d475ec400c5a3cb131654d934fc6ba",
"assets/images/help_center.png": "216168d248169454d0d37306135f58e7",
"assets/images/go_shopping_true.png": "bc51c7e8d9076b6406ef36e4f84e7ce6",
"assets/images/close2.png": "c5e1c150e452137b494589936f1fb65c",
"assets/images/commodity_classification.png": "f4fe4e3f100382f0358b8c5c287f6f24",
"assets/images/user_default.png": "e55de0d40de73b2d18febb3b95fdc014",
"assets/images/for_goods.png": "908c8e4c1d64691e2e859582a9effdc3",
"assets/images/light_close.png": "d4c4636bcd17fc99694d5855597989ce",
"assets/images/bootstrap_1.png": "3a8be0491a47c98f97b396ffc08d3b86",
"assets/images/my_position.png": "6296855d115e8e89e28922ee8cdba4c4",
"assets/images/jd.png": "4d7853baa443a881038c6a282d279491",
"assets/images/circle_of_friends.png": "19bc168ea17f0b31bcee970d3dedca14",
"assets/images/ready_storag.png": "99434068677d7174c6f652c9a9e0e130",
"assets/images/search_icon.png": "cdd758ae8c01714a620489b49bde9db5",
"assets/images/transshipment_true.png": "697f2e29c3e576678968142043383c19",
"assets/images/collect_day_true.png": "f38786a4cc6089ba32379ed4a0d7c7d1",
"assets/images/customer_service.png": "e4afc75ae06ffe0ebee483aaa991e2e1",
"assets/images/wechat_customer_service.png": "e2a1fe0cf456778ee5ec54f3089821eb",
"assets/images/warehouse_send.png": "b36c5ec5cce890895a43f1c83fbc6c6b",
"assets/images/triangle_top.png": "62f32c90b8d167aba118775f7975a07e",
"assets/images/mine_true.png": "29319e863e3ebc8572988a1db9e0f966",
"assets/images/ic_lucky_turntable.png": "67e013d7537044d57e16958e0e03f911",
"assets/images/no_coupons.png": "82e01b4812f13ccc9ca8b18ebd70397f",
"assets/images/back011.png": "59c7b51025f814974875a9628055cd70",
"assets/images/taobao.png": "34ae1d0ed8ef46a8242b2195b1c3b79c",
"assets/images/my_spellok.png": "0a08279c7e1eaa92d5165ab9aafdf0d8",
"assets/images/ic_lucky_turntable_pointer.png": "a4fe3acf23e4c7f3609bc9cc72647f2f",
"assets/images/triangle_down.png": "ee6903f69757cee5f5c6351f737367a9",
"assets/images/more_mall.png": "f9237ed7dcb9b8dda352fd65f49803db",
"assets/images/estimation_freight.png": "f355e7d5d51956aadf248f872cef92df",
"assets/images/mepage_message.png": "84d2c8b4dd7fb6ff3244ba2c6fa96cd7",
"assets/images/go_shopping_false.png": "baea5b685ed2a7f3eae8e7f89af194dd",
"assets/images/select_background.png": "6addbbe73b7021ac1ae53d072c3aded7",
"assets/images/load_icon.png": "8ef07007045f9f4ef147ce07ef11b6d8",
"assets/images/wallet_icon.png": "6ac0c803e29a23407191eb724205a083",
"assets/images/home_page_false.png": "9fc0f01fc95104a87c660ab5bafff6dc",
"assets/images/shopping_cart_false.png": "8cad60eee3d877bf7d3a8c1fd944f6e3",
"assets/images/check3.jpg": "3d1705850969417292bd3758e6353433",
"assets/images/logo.png": "a66aecef814ae886ea785d7745b3e4a2",
"assets/images/my_collection.png": "c637add80c766118f98e0f2d8964dca9",
"assets/images/estimation_of_freight.png": "a7ddcea80a077a341640873cc848e0f0",
"assets/images/triangular_bubble.jpg": "60a457f876720a4057a048f4cbf97423",
"assets/images/look_over.png": "fc9dd52cbbbcc62afc14e1fee131dc29",
"assets/images/warehouse_address.png": "45695c7abcf8f3e8092bd721b6021812",
"assets/images/my/my_wechat.png": "d6f4141cd3e7719efc9cf7c6e3b480fc",
"assets/images/my/my_addressus.png": "a8a19159275c7ddcf1726e148e2b2884",
"assets/images/my/arrowright.png": "04bf6e2d60e54e55c9e0dd0dc36e6dc0",
"assets/images/my/cart.png": "29f0c0cbb8ea21ac118909cd12d3e450",
"assets/images/my/zhuan_address.png": "89552cba4e4be6c4ac9514878c2b7552",
"assets/images/my/pricesearchc.png": "6baf1be06ccd39ba0e16bd72d86ad813",
"assets/images/my/pricesearcht.png": "6cf0f4172fe5478d5d2c0189b1f4a454",
"assets/images/my/zhuan_addressn.png": "8955bf4983b15f349de76b23aa41dfff",
"assets/images/my/pricesearchd.png": "ab369a25b936220ee63adc407a5e7cc0",
"assets/images/my/zhuan_submitok.png": "7e9a8264a6ac5770cb580147fe621813",
"assets/images/my/my_arrowb.png": "3b5a227284d29bb91d4ee1181a3de8f4",
"assets/images/my/my_arrowt.png": "3198fbeb7b95bc64aa93116e04fb9a9b",
"assets/images/my/my_nofootprint.png": "f80f209a0195d9fbaa9ad665a3afd343",
"assets/images/my/my_location.png": "5ef17813fd75be9faae0b97a07322421",
"assets/images/my/my_addressd.png": "62c0b2000d77893ba70f30f57a5a89f3",
"assets/images/my/my_addresss.png": "6addbbe73b7021ac1ae53d072c3aded7",
"assets/images/my/my_addresse.png": "804d2c9477bcc9ce2a5dbb9dd86fa935",
"assets/images/my/my_payok.png": "0ab8477d804bd2cac72108dbcd30c076",
"assets/images/my/my_shipicon.png": "92e64b2bc90d2c4f39e8854ad5249130",
"assets/images/back_light.png": "975959765c1f47290129687035bc3841",
"assets/images/location_icon.png": "bf656f50cd4b59028d12f361e4ec6442",
"assets/images/orientation.png": "5263e9455137c0c5157b90f590b552fc",
"assets/images/transshipment_false.png": "58b7619ceba325892f56ebbaae043d12",
"assets/images/ic_super_turntable_blind_box.png": "8cb1c1cf013a2ffe4f8900b2e560174f",
"assets/images/expire_icon.png": "f7c1e61c67fd5a8387790795503793b7",
"assets/images/sign_in_icon.png": "f121554559cf5b30a650156f95411d64",
"assets/images/unselected_background.png": "a8a19159275c7ddcf1726e148e2b2884",
"assets/images/national_day_coupon5.png": "b27738b64331b08de006fd25b50b2cb5",
"assets/images/warning2.png": "d60feb55948f12efcc1429a864c19fdd",
"assets/images/select.png": "a018b67b3ce6b6566c9dd235707aed82",
"assets/images/reload_light.png": "5f72b7da48e5391d13373b9608df896d",
"assets/images/copy_link.png": "bf0e83617d9cfc0b344461a656350714",
"assets/images/national_day_coupon4.png": "a957b6c4f8835d05e38b27001a7dcf3a",
"assets/images/national_day_coupon6.png": "9c99678ef2dff04e00fe5c4b66b2250c",
"assets/images/logo_3.png": "801f76e56132a2902c71685ff708db99",
"assets/images/mine_warehouse_address.png": "185267ee291939195b44ec542f96d18d",
"assets/images/share_day.png": "aa0d7efa08e557e8444e8e884dc16790",
"assets/images/modify_address.png": "7e825e5b08260baff378169d42932ec8",
"assets/images/shopping_cart_true.png": "bb68fdba53aae445e25666ae7af93bcf",
"assets/images/more.png": "bb25fad2d46e5f84b8cdc7f1fd92372b",
"assets/images/my_footprints.png": "ef32b95f9c0e78124362d164b85502cd",
"assets/images/pdd.png": "3f5aede6071d0aafb536b7618552b633",
"assets/images/no_order.png": "14fb98ebcca0e203db0c0fc72ab26e24",
"assets/images/setting_icon.png": "2ed708f507355adbae4c4e8df399b1ef",
"assets/images/warn.png": "c4f578f1ecf58329241c48c4c29ad577",
"assets/images/addresstitlebg.png": "d829cba51d01ea7e13865218fd652d81",
"assets/images/logo_2.png": "cc7a6876ed57c040c20060f0323ce8d6",
"assets/images/wechat.png": "59ffb29e32b14073b57fcb0b599f3a06",
"assets/images/facebook.png": "5f0695885328e369f1e80150289f2c74",
"assets/images/national_day_coupon3.png": "25bbfacd6b364d41049ccfba41db572f",
"assets/images/ascending_order_false.png": "73c3e5bcb511af24d2aecb8c4de5eed9",
"assets/images/wechat_friend.png": "a767c38d50a8cf5ca8bdd6391588dcd0",
"assets/images/descending_order_true.png": "42bf32dda30399070ca3fed3e62c45c5",
"assets/images/national_day_coupon2.png": "db8213782aa9284eac22ad22fea000c9",
"assets/images/back_dark.png": "150f3d47aad02a5737049cfde8bf5d0a",
"assets/images/central_point.png": "3c5892513d3822c09ba7d4583b6d152a",
"assets/images/scan.png": "3d605632d0bb98f23a063900d8b98021",
"assets/images/i_need_share_mail.png": "2f676ccbad1082bc57946738253b7748",
"assets/images/shut_down_day.png": "e358b342be447fcbcb9acdd7b813d37f",
"assets/images/national_day_coupon1.png": "8dc04a5783685e160aa00dab436c5568",
"assets/AssetManifest.json": "ecb3f15a34f68a5150eee56918fe50fe",
"assets/NOTICES": "7f088bd0bd4e55744ad116aca806de1c",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/AssetManifest.bin.json": "6be29aec4a4f3cff0990a15984bf80b9",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "00029e940de6a67e3878ecbda7e8f0fa",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/AssetManifest.bin": "7f18951f23edeec3c555c5309b468c44",
"assets/fonts/MaterialIcons-Regular.otf": "b08893f5836902ff1972844374cdcfb9",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
