const numberField = ({
  required = false,
  min = 0,
  max,
  defaultValue,
} = {}) => ({
  type: Number,
  required,
  min,
  ...(max !== undefined && { max }),
  ...(defaultValue !== undefined && {
    default: defaultValue,
  }),
});

export default numberField;
