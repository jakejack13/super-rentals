'use strict';

const EmberApp = require('ember-cli/lib/broccoli/ember-app');
const { compatBuild } = require('@embroider/compat');

module.exports = async function (defaults) {
  const { buildOnce } = await import('@embroider/vite');
  let app = new EmberApp(defaults, {
    // Add options here
  });

  const { setConfig } = await import('@warp-drive/core/build-config');
  setConfig(app, __dirname, {});

  return compatBuild(app, buildOnce);
};
