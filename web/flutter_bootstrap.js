{{flutter_js}}
{{flutter_build_config}}

if (window._flutter && window._flutter.buildConfig && Array.isArray(window._flutter.buildConfig.builds)) {
  for (const build of window._flutter.buildConfig.builds) {
    if (build && build.mainJsPath && !build.mainJsPath.includes("?")) {
      build.mainJsPath = build.mainJsPath + "?v=" + {{flutter_service_worker_version}};
    }
  }
}

_flutter.loader.load({
  serviceWorkerSettings: {
    serviceWorkerVersion: {{flutter_service_worker_version}},
  },
});
