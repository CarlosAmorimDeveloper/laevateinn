const path = require("path");

module.exports = {
  process(src, sourcePath, filename, config, options) {
    return {
      code: `module.exports = ${JSON.stringify(path.basename(sourcePath))};`,
    };
  },
};
