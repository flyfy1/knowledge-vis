'use strict';
/* Number formatting for per-language bindings (bindings.cjs: { zh, en }, see scripts/lib/template.cjs).
   Only digits come out (thousands commas, U+2212 minus, trailing zeros dropped); the unit words stay in the prose,
   so zh writes "{=x} 万元" / "{=x} 亿美元" and en "RMB {=x}" / "US${=x} billion".
   Scale from an already-rounded figure so neither language gains or loses precision:
     const bn = 15.2;  b['x'] = { zh: NF.yi(bn * 1e9), en: NF.num(bn, 1) };   // zh 152 (亿), en 15.2 (billion)
   Exports:
     num(x, d)      x with at most d decimals (default 2)
     wan(x, d)      x / 1e4   (zh 万)          yi(x, d)      x / 1e8   (zh 亿)
     million(x, d)  x / 1e6   (en million)      billion(x, d) x / 1e9   (en billion) */
function num(x, d) {
  let s = Math.abs(x).toFixed(d == null ? 2 : d);
  if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
  const [i, f] = s.split('.');
  const neg = x < 0 && Number(s) !== 0;
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}
const scaled = k => (x, d) => num(x / k, d);
module.exports = { num, wan: scaled(1e4), yi: scaled(1e8), million: scaled(1e6), billion: scaled(1e9) };
