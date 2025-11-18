type StringResolvable = ConstructorParameters<typeof String>[0];

const formatter = new Intl.ListFormat("en", { style: "long", type: "conjunction" });

export const listify = (items: Array<StringResolvable>): string => {
  const strings = items.map(String);

  return formatter.format(strings);
};
