const stringField = ({
  required = false,
  unique = false,
  trim = true,
  lowercase = false,
  defaultValue,
} = {}) => ({
  type: String,
  required,
  unique,
  trim,
  lowercase,
  ...(defaultValue !== undefined && {
    default: defaultValue,
  }),
});

export default stringField;
