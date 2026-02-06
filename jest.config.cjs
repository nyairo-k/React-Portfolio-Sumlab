module.exports = {
  testEnvironment: "jsdom",
  transform: {
    // We added configuration to @swc/jest here
    "^.+\\.(t|j)sx?$": [
      "@swc/jest",
      {
        jsc: {
          parser: {
            syntax: "ecmascript",
            jsx: true, // This tells it to allow <JSX> tags
          },
          transform: {
            react: {
              runtime: "automatic", // This supports the modern React way
            },
          },
        },
      },
    ],
  },
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
  },
  setupFilesAfterEnv: ["@testing-library/jest-dom"],
};