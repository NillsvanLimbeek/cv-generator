import antfu from '@antfu/eslint-config';

export default antfu({
  vue: true,
  stylistic: {
    semi: true,
  },
}, {
  rules: {
    'vue/custom-event-name-casing': 'off',
    'vue/max-attributes-per-line': ['error', { singleline: { max: 1 } }],
  },
});
