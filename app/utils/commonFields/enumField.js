const enumField = ({ values = [], defaultValue, required = false } = {}) => ({
  type: String,
  enum: values,
  required,
  ...(defaultValue !== undefined && {
    default: defaultValue,
  }),
});

export default enumField;
