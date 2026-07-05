const booleanField = ({ defaultValue = false } = {}) => ({
  type: Boolean,
  default: defaultValue,
});

export default booleanField;
