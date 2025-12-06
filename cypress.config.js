// const { defineConfig } = require("cypress");

// module.exports = defineConfig({
//   e2e: {
//     setupNodeEvents(on, config) {
//       // implement node event listeners here
//     },

//   },
//   supportFile: false,
// });


// const { defineConfig } = require("cypress");

// module.exports = defineConfig({
//   e2e: {
//     supportFile: false,
//     experimentalSourceRewriting: false,
//   },
//   supportFile: false,
//   video: false,
//   screenshotOnRunFailure: true,
// });

const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    supportFile: false,          // ← כאן זה המקום הנכון!
    experimentalSourceRewriting: false,
    video: false,
    screenshotOnRunFailure: true,
  }
});

