export const capitalize = (stringResolvable: ConstructorParameters<typeof String>[0]) => {
  const string = String(stringResolvable);

  if (string.length === 0) {
    return "";
  }

  return string.charAt(0).toUpperCase() + string.slice(1);
};
