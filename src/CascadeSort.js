import LENS from './FpLens.js';

/// CASCADE SORT FUNCTION
export const SORT = { ASCENDING: 1, DESCENDING: -1 };

export function cascadeSortV1(...spec) {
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

export function cascadeSortV2(...specV2) {
  const _cascadeSort = (specs) => {
    if (!specs.length) return () => 0;

    const [spc, ..._specs] = specs;
    const lens = LENS(...spc[0]);
    const ord = typeof spc[1] === 'string' ? SORT[spc[1]] : spc[1];

    return (a, b) => {
      const _a = lens(a);
      const _b = lens(b);
      return ((_a > _b) - (_a < _b)) * ord || _cascadeSort(_specs)(a, b);
    };
  };
  return (data) => data.sort(_cascadeSort(specV2));
}
