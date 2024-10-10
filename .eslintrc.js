module.exports = {
  extends: [
    // 'eslint:recommended',
    'plugin:react/recommended',
    'standard',
    'standard-jsx',
    'ts-standard',
    'ts-standard-jsx'
  ],
  parser: 'babel-eslint',
  parserOptions: {
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true
    }
  },
  rules: {
    'no-console': 'off',
    'no-undef': 'off',
    'react/display-name': false,
    'react/prop-types': false
  }
};
