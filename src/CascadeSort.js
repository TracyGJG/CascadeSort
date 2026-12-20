/// CASCADE SORT FUNCTION
export const SORT = { ASCENDING: 1, DESCENDING: -1 };

export function cascadeSort(...spec) {
  const _cascadeSort = (specs) => {
    if (!specs.length) return () => 0;

    const [spc, ..._specs] = specs;
    const [col, ord] = Object.entries(spc)[0];

    return (a, b) =>
      ((a[col] > b[col]) - (a[col] < b[col])) * ord ||
      _cascadeSort(_specs)(a, b);
  };
  return (data) => data.sort(_cascadeSort(spec));
}
