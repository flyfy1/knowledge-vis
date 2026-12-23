(() => {
  'use strict';
  const model = window.DistributionModel;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const state = { center: 5, spread: 1.7, skew: 0, threshold: 7, lang: document.documentElement.getAttribute('data-lang-url') || localStorage.getItem('knowledge-vis-lang') || 'zh' };

  const copy = STR;

  function format(template, values) { return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? ''); }
  function applyLanguage() {
    const lang = state.lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    $$('[data-i18n]').forEach(node => { const key = node.dataset.i18n; if (copy[lang][key]) node.textContent = copy[lang][key]; });
    $$('[data-lang]').forEach(button => button.classList.toggle('active', button.dataset.lang === lang));
    $('#chart-title').textContent = copy[lang].chartTitle;
    $('#chart-desc').textContent = copy[lang].chartDesc;
    render();
  }

  function getState() { return model.buildState(state); }

  function renderChart(current) {
    const svg = $('#distribution-chart');
    svg.querySelectorAll('.dynamic').forEach(node => node.remove());
    const left = 55, top = 24, plotWidth = 760, plotHeight = 250, base = top + plotHeight;
    const maxP = Math.max(...current.probabilities);
    const xFor = value => left + (value / 10) * plotWidth;
    [0, .25, .5, .75, 1].forEach(level => {
      const y = base - level * plotHeight;
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', left); line.setAttribute('x2', left + plotWidth); line.setAttribute('y1', y); line.setAttribute('y2', y); line.setAttribute('class', 'chart-grid dynamic'); svg.appendChild(line);
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', 6); text.setAttribute('y', y + 5); text.setAttribute('class', 'chart-label dynamic'); text.textContent = `${Math.round(level * maxP * 100)}%`; svg.appendChild(text);
    });
    const axis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    axis.setAttribute('x1', left); axis.setAttribute('x2', left + plotWidth); axis.setAttribute('y1', base); axis.setAttribute('y2', base); axis.setAttribute('class', 'chart-axis dynamic'); svg.appendChild(axis);
    current.outcomes.forEach((outcome, index) => {
      const probability = current.probabilities[index];
      const width = plotWidth / 11 - 8;
      const x = xFor(outcome) - width / 2;
      const height = (probability / maxP) * (plotHeight - 20);
      const bar = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      bar.setAttribute('x', x); bar.setAttribute('y', base - height); bar.setAttribute('width', width); bar.setAttribute('height', height); bar.setAttribute('rx', 5); bar.setAttribute('class', `bar dynamic${outcome >= current.threshold ? ' tail' : ''}`); bar.setAttribute('aria-label', `${outcome}: ${(probability * 100).toFixed(1)}%`); svg.appendChild(bar);
      const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.setAttribute('x', x + width / 2); label.setAttribute('y', base + 23); label.setAttribute('text-anchor', 'middle'); label.setAttribute('class', 'chart-label dynamic'); label.textContent = outcome; svg.appendChild(label);
    });
    const meanLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    meanLine.setAttribute('x1', xFor(current.mean)); meanLine.setAttribute('x2', xFor(current.mean)); meanLine.setAttribute('y1', top - 3); meanLine.setAttribute('y2', base); meanLine.setAttribute('class', 'mean-line dynamic'); svg.appendChild(meanLine);
    const meanLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    meanLabel.setAttribute('x', xFor(current.mean) + 6); meanLabel.setAttribute('y', top + 12); meanLabel.setAttribute('class', 'marker-label dynamic'); meanLabel.textContent = `E[X] ${current.mean.toFixed(2)}`; svg.appendChild(meanLabel);
    const thresholdLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    thresholdLine.setAttribute('x1', xFor(current.threshold)); thresholdLine.setAttribute('x2', xFor(current.threshold)); thresholdLine.setAttribute('y1', top - 3); thresholdLine.setAttribute('y2', base); thresholdLine.setAttribute('class', 'threshold-line dynamic'); svg.appendChild(thresholdLine);
    const thresholdLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    thresholdLabel.setAttribute('x', xFor(current.threshold) + 6); thresholdLabel.setAttribute('y', base - 8); thresholdLabel.setAttribute('class', 'marker-label dynamic'); thresholdLabel.textContent = `${copy[state.lang].legendThreshold} ${current.threshold}`; svg.appendChild(thresholdLabel);
  }

  function render() {
    const current = getState();
    renderChart(current);
    $('#center-value').textContent = current.center.toFixed(1); $('#spread-value').textContent = current.spread.toFixed(1); $('#skew-value').textContent = current.skew.toFixed(1); $('#threshold-value').textContent = current.threshold;
    $('#mean-value').textContent = current.mean.toFixed(2); $('#mode-value').textContent = current.mode; $('#mean-gap-value').textContent = (current.mean - current.mode).toFixed(2);
    $('#variance-value').textContent = current.variance.toFixed(2); $('#sd-value').textContent = current.sd.toFixed(2); $('#tail-value').textContent = `${(current.tailProbability * 100).toFixed(1)}%`; $('#tail-percent').textContent = `${(current.tailProbability * 100).toFixed(1)}%`;
    $('#z-value').textContent = `${current.sd ? ((current.threshold - current.mean) / current.sd).toFixed(2) : '0.00'}σ`;
    $('#mean-readout').textContent = format(copy[state.lang].meanReadout, { mean: current.mean.toFixed(2), mode: current.mode, gap: Math.abs(current.mean - current.mode).toFixed(2) });
    $('#spread-readout').textContent = format(copy[state.lang].spreadReadout, { sd: current.sd.toFixed(2) });
    $('#tail-readout').textContent = format(copy[state.lang].tailReadout, { threshold: current.threshold, probability: `${(current.tailProbability * 100).toFixed(1)}%` });
    $('#tail-fill').style.width = `${current.tailProbability * 100}%`;
    const bandLeft = model.clamp((current.mean - current.sd * 2) / 10, 0, 1) * 100; const bandRight = model.clamp((current.mean + current.sd * 2) / 10, 0, 1) * 100;
    $('#spread-band').style.left = `${bandLeft}%`; $('#spread-band').style.width = `${Math.max(1, bandRight - bandLeft)}%`; $('#spread-mean').style.left = `${model.clamp(current.mean / 10, 0, 1) * 100}%`;
    document.querySelectorAll('.quiz-option').forEach(button => button.classList.remove('selected'));
    $('#feedback').hidden = true;
  }

  function setValues(values) {
    Object.assign(state, values);
    $('#center').value = state.center; $('#spread').value = state.spread; $('#skew').value = state.skew; $('#threshold').value = state.threshold;
    render();
  }

  ['center', 'spread', 'skew', 'threshold'].forEach(id => { $(`#${id}`).addEventListener('input', event => { state[id] = Number(event.target.value); render(); }); });
  $$('[data-lang]').forEach(button => button.addEventListener('click', () => { state.lang = button.dataset.lang; localStorage.setItem('knowledge-vis-lang', state.lang); applyLanguage(); }));
  $$('[data-preset]').forEach(button => button.addEventListener('click', () => {
    const presets = { balanced: { center: 5, spread: 1.7, skew: 0 }, right: { center: 4.6, spread: 1.5, skew: .82 }, left: { center: 5.4, spread: 1.5, skew: -.82 }, wide: { center: 5, spread: 3, skew: 0 } };
    setValues(presets[button.dataset.preset]);
    $$('[data-preset]').forEach(item => item.classList.toggle('active', item === button));
  }));
  $$('.quiz-option').forEach(button => button.addEventListener('click', () => {
    const result = model.misconceptionFeedback(button.dataset.choice, getState()); const feedback = $('#feedback');
    $$('.quiz-option').forEach(item => item.classList.toggle('selected', item === button));
    feedback.hidden = false; feedback.classList.toggle('error', !result.correct); feedback.textContent = format(copy[state.lang][result.key], result.values);
  }));
  $('#reset').addEventListener('click', () => { setValues({ center: 5, spread: 1.7, skew: 0, threshold: 7 }); $$('[data-preset]').forEach(item => item.classList.remove('active')); });
  applyLanguage();
})();
