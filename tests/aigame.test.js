'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { validateJsonSchemaSubset } = require('./helpers/json-schema-subset');
const { validateJsonSchemaSubset } = require('./helpers/json-schema-subset');

const html = fs.readFileSync(path.join(__dirname, '..', 'aigame.html'), 'utf8');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
assert.ok(scriptMatch, 'aigame.html must contain its browser script');
const source = scriptMatch[1];

test('embedded game script parses and makes no network calls', () => {
  assert.doesNotThrow(() => new vm.Script(source, { filename: 'aigame.html' }));
  assert.doesNotMatch(source, /\bfetch\s*\(|new\s+XMLHttpRequest|new\s+WebSocket|new\s+EventSource/);
});

function makeHarness() {
  const context2d = {
    createLinearGradient() { return { addColorStop() {} }; },
    createRadialGradient() { return { addColorStop() {} }; },
    fillRect() {}, strokeRect() {}, clearRect() {}, drawImage() {},
    save() {}, restore() {}, beginPath() {}, moveTo() {}, lineTo() {},
    stroke() {}, arc() {}, setLineDash() {}, fillText() {}, fill() {}
  };

  class FakeClassList {
    constructor() { this.values = new Set(); }
    add(value) { this.values.add(value); }
    remove(value) { this.values.delete(value); }
    contains(value) { return this.values.has(value); }
    toggle(value, force) {
      const shouldAdd = force === undefined ? !this.values.has(value) : Boolean(force);
      if (shouldAdd) this.values.add(value);
      else this.values.delete(value);
      return shouldAdd;
    }
  }

  class FakeElement {
    constructor(id) {
      this.id = id;
      this.style = {};
      this.dataset = {};
      this.classList = new FakeClassList();
      this.listeners = new Map();
      this.children = [];
      this.value = '';
      this.textContent = '';
      this.innerHTML = '';
      this.scrollTop = 0;
      this.width = 460;
      this.height = 620;
    }
    getContext() { return context2d; }
    addEventListener(type, callback) {
      if (!this.listeners.has(type)) this.listeners.set(type, []);
      this.listeners.get(type).push(callback);
    }
    dispatch(type, event = {}) {
      for (const callback of this.listeners.get(type) || []) {
        callback({ ...event, target: this });
      }
    }
    click() {
      if (typeof this.onclick === 'function') this.onclick({ target: this });
      this.dispatch('click');
    }
    appendChild(child) { this.children.push(child); return child; }
    removeChild(child) {
      const index = this.children.indexOf(child);
      if (index >= 0) this.children.splice(index, 1);
      return child;
    }
    get childElementCount() { return this.children.length; }
    get firstElementChild() { return this.children[0] || null; }
    get scrollHeight() { return this.children.length; }
    getBoundingClientRect() { return { top: 0, width: 460, height: 620 }; }
  }

  const ids = [
    'shaft', 'log', 'hits', 'roundLabel', 'targetLane', 'score',
    'balanceText', 'balanceMark', 'geometry', 'tokenCount', 'exit',
    'selected', 'triCount', 'hostLine', 'hostSub', 'verifyPrompt',
    'rot', 'z', 'rotVal', 'zVal', 'hostCue', 'verifyConfirm',
    'verifyDispute', 'push', 'pull', 'release', 'step', 'clearTri',
    'reset', 'status', 'gameResult', 'nextChallenge', 'resetScore',
    'send', 'prompt', 'formula'
  ];
  const elements = new Map(ids.map(id => [id, new FakeElement(id)]));
  const triButtons = [1, 2, 3].map(value => {
    const button = new FakeElement('tri-' + value);
    button.dataset.tri = String(value);
    return button;
  });
  const document = {
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, new FakeElement(id));
      return elements.get(id);
    },
    createElement(tag) { return new FakeElement(tag); },
    querySelectorAll(selector) {
      return selector === '[data-tri]' ? triButtons : [];
    }
  };

  let clock = 1000;
  let nextFrameId = 1;
  const frames = new Map();
  const math = Object.create(Math);
  math.random = () => 0.5;
  const window = {};
  const sandbox = {
    document,
    window,
    Math: math,
    performance: { now: () => clock },
    requestAnimationFrame(callback) {
      const id = nextFrameId++;
      frames.set(id, callback);
      return id;
    },
    cancelAnimationFrame(id) { frames.delete(id); }
  };

  vm.runInNewContext(source, sandbox, { filename: 'aigame.html' });

  return {
    api: window.WM_TEST,
    elements,
    triButtons,
    setNow(value) { clock = value; },
    pendingFrames() { return frames.size; },
    advanceFrame(timestamp) {
      const current = Array.from(frames.entries());
      for (const [id, callback] of current) {
        frames.delete(id);
        callback(timestamp);
      }
    }
  };
}

test('runtime boots with eight stable layer labels and aligned supports', () => {
  const runtime = makeHarness();
  assert.equal(Array.from(runtime.api.layers, layer => layer.fn).join(''), 'ABCDEFGH');
  assert.equal(runtime.api.state.tokens.length, 0);
  assert.equal(runtime.elements.get('geometry').textContent, 'ALIGNED');
});

test('support movement refreshes geometry and the readout', () => {
  const runtime = makeHarness();
  const before = runtime.api.supportSegments(0)[0][0].x;
  runtime.api.moveSelected(12);
  const after = runtime.api.supportSegments(0)[0][0].x;
  assert.equal(runtime.api.state.offsets[0], 12);
  assert.notEqual(after, before);
  assert.equal(runtime.elements.get('geometry').textContent, '1 / 8 SHIFTED');
});

test('canvas selection assigns an armed TRI marker to the selected support', () => {
  const runtime = makeHarness();
  runtime.triButtons[0].click();
  runtime.elements.get('shaft').dispatch('click', { clientY: 280 });
  assert.equal(runtime.api.state.selected, 3);
  assert.equal(runtime.api.state.tri[1], 3);
  assert.equal(runtime.elements.get('triCount').textContent, '1/3');
  runtime.elements.get('clearTri').click();
  assert.equal(runtime.api.state.tri[1], null);
  assert.equal(runtime.elements.get('triCount').textContent, '0/3');
});

test('release creates eight tokens and animation scheduling is single-instance', () => {
  const runtime = makeHarness();
  runtime.api.release();
  assert.equal(runtime.api.state.tokens.length, 8);
  assert.equal(runtime.pendingFrames(), 1);
  runtime.api.startAnimation();
  assert.equal(runtime.pendingFrames(), 1);
  runtime.elements.get('reset').click();
  assert.equal(runtime.api.state.running, false);
  assert.equal(runtime.api.state.tokens.length, 0);
  assert.equal(runtime.pendingFrames(), 0);
});

test('wall-clock safety stop halts a delayed animation frame after 45 seconds', () => {
  const runtime = makeHarness();
  runtime.setNow(5000);
  runtime.api.release();
  runtime.advanceFrame(5000);
  assert.equal(runtime.pendingFrames(), 1);
  runtime.advanceFrame(50001);
  assert.equal(runtime.api.state.running, false);
  assert.equal(runtime.elements.get('status').textContent, 'CASCADE TIME LIMIT');
  assert.equal(runtime.pendingFrames(), 0);
});

test('exact-overlap collision handling is finite and repeatable', () => {
  const runtime = makeHarness();
  function runOnce() {
    runtime.api.reset();
    const segment = runtime.api.supportSegments(0)[0];
    const x = (segment[0].x + segment[1].x) / 2;
    const y = (segment[0].y + segment[1].y) / 2 - 0.2;
    runtime.api.state.tokens = [{
      id: 1, x, y, vx: 0, vy: 0, r: 7, color: '#fff', done: false
    }];
    runtime.api.simulateStep();
    const token = runtime.api.state.tokens[0];
    const result = [token.x, token.y, token.vx, token.vy];
    assert.ok(result.every(Number.isFinite), 'collision must not produce NaN or Infinity');
    return result.map(value => Math.round(value * 1e9) / 1e9);
  }
  assert.deepEqual(runOnce(), runOnce());
});


function makeTapCounterHarness() {
  class Element {
    constructor(id) {
      this.id = id;
      this.textContent = '';
      this.disabled = false;
      this.listeners = new Map();
    }
    addEventListener(type, callback) {
      if (!this.listeners.has(type)) this.listeners.set(type, []);
      this.listeners.get(type).push(callback);
    }
    click() {
      if (this.disabled) return;
      for (const callback of this.listeners.get('click') || []) {
        callback({ type: 'click', target: this });
      }
    }
  }

  const elements = new Map(
    ['tap-count', 'last-tap', 'tap-button', 'reset-button']
      .map(id => [id, new Element(id)])
  );
  const document = {
    getElementById(id) {
      assert.ok(elements.has(id), 'unexpected tap-counter element: ' + id);
      return elements.get(id);
    }
  };
  const html = fs.readFileSync(
    path.join(__dirname, '..', 'examples', 'tap-counter', 'index.html'),
    'utf8'
  );
  const match = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(match, 'tap-counter example must contain its browser script');
  const script = match[1];
  assert.doesNotThrow(() => new vm.Script(script, { filename: 'tap-counter/index.html' }));
  assert.doesNotMatch(script, /\bfetch\s*\(|new\s+XMLHttpRequest|new\s+WebSocket|new\s+EventSource/);
  vm.runInNewContext(script, { document, Date }, { filename: 'tap-counter/index.html' });
  return { elements };
}

test('tap counter increments on click and records a timestamp', () => {
  const runtime = makeTapCounterHarness();
  runtime.elements.get('tap-button').click();
  assert.equal(runtime.elements.get('tap-count').textContent, '1');
  assert.match(runtime.elements.get('last-tap').textContent, /^Last tap: /);
  const timestamp = runtime.elements.get('last-tap').textContent.slice('Last tap: '.length);
  assert.ok(Number.isFinite(Date.parse(timestamp)));
});

test('tap counter reset clears count and timestamp display', () => {
  const runtime = makeTapCounterHarness();
  runtime.elements.get('tap-button').click();
  runtime.elements.get('tap-button').click();
  assert.equal(runtime.elements.get('tap-count').textContent, '2');
  runtime.elements.get('reset-button').click();
  assert.equal(runtime.elements.get('tap-count').textContent, '0');
  assert.equal(runtime.elements.get('last-tap').textContent, 'No taps recorded yet.');
});

test('tap counter state fixture matches the documented initial state', () => {
  const fixture = JSON.parse(fs.readFileSync(
    path.join(__dirname, '..', 'examples', 'tap-counter', 'state.example.json'),
    'utf8'
  ));
  assert.equal(fixture.component_id, 'ui_tap_counter_01');
  assert.equal(fixture.component_type, 'interactive_counter');
  assert.deepEqual(fixture.state, {
    current_count: 0,
    max_allowed_taps: null,
    is_active: true,
    last_tap_timestamp: null
  });
  const schema = JSON.parse(fs.readFileSync(
    path.join(__dirname, '..', 'examples', 'tap-counter', 'state.schema.json'),
    'utf8'
  ));
  assert.equal(schema.$schema, 'https://json-schema.org/draft/2020-12/schema');
  assert.deepEqual(schema.required, ['component_id', 'component_type', 'state', 'events']);
});


test('main protection ruleset file is valid and pins the reliability gate', () => {
  const ruleset = JSON.parse(fs.readFileSync(
    path.join(__dirname, '..', '.github', 'rulesets', 'protect-main.json'),
    'utf8'
  ));
  assert.equal(ruleset.target, 'branch');
  assert.equal(ruleset.enforcement, 'active');
  assert.deepEqual(ruleset.conditions.ref_name.include, ['refs/heads/main']);
  assert.deepEqual(ruleset.bypass_actors, []);

  const pullRequestRule = ruleset.rules.find(rule => rule.type === 'pull_request');
  assert.ok(pullRequestRule);
  assert.equal(pullRequestRule.parameters.required_approving_review_count, 1);
  assert.equal(pullRequestRule.parameters.require_last_push_approval, true);
  assert.equal(pullRequestRule.parameters.required_review_thread_resolution, true);

  const checkRule = ruleset.rules.find(rule => rule.type === 'required_status_checks');
  assert.ok(checkRule);
  assert.equal(checkRule.parameters.strict_required_status_checks_policy, true);
  assert.deepEqual(checkRule.parameters.required_status_checks, [{
    context: 'Browser-script and interaction regression checks',
    integration_id: 15368
  }]);
});


test('repository-root HUMOR_BARRIER declaration follows the shared contract', () => {
  const context = JSON.parse(fs.readFileSync(
    path.join(__dirname, '..', 'project-context.json'),
    'utf8'
  ));
  const barrier = context.humor_barrier;
  const schema = JSON.parse(fs.readFileSync(
    path.join(__dirname, '..', 'humor-barrier', 'humor-barrier.schema.json'),
    'utf8'
  ));
  assert.equal(barrier.id, 'HUMOR_BARRIER');
  assert.equal(barrier.version, '1.0.0');
  assert.equal(barrier.scope, 'global_inherited');
  assert.equal(barrier.barrier_role, 'interpretive_preservation_layer_not_a_content_filter');
  assert.equal(barrier.humor_presence, 'assess_per_segment');
  assert.equal(barrier.ambiguity_rule, 'preserve_and_flag; ask_before_removal_or_rewrite');
  assert.deepEqual(barrier.applies_to, schema.properties.applies_to.items.enum);
  assert.equal(schema.$schema, 'https://json-schema.org/draft/2020-12/schema');
  assert.equal(schema.additionalProperties, false);
  assert.deepEqual(schema.required, [
    'id', 'version', 'scope', 'applies_to', 'barrier_role',
    'humor_presence', 'preservation_rules', 'ambiguity_rule',
    'does_not_override', 'annotations'
  ]);
  for (const value of Object.values(barrier.preservation_rules)) {
    assert.equal(value, true, 'all preservation rules must remain enabled');
  }
  assert.deepEqual(barrier.does_not_override, [
    'safety_and_policy_constraints',
    'factuality_and_evidence',
    'explicit_user_correction'
  ]);
  assert.deepEqual(barrier.annotations, []);
});


test('HUMOR_BARRIER declaration validates against every schema keyword used by the contract', () => {
  const context = JSON.parse(fs.readFileSync(
    path.join(__dirname, '..', 'project-context.json'), 'utf8'
  ));
  const schema = JSON.parse(fs.readFileSync(
    path.join(__dirname, '..', 'humor-barrier', 'humor-barrier.schema.json'), 'utf8'
  ));
  assert.deepEqual(validateJsonSchemaSubset(context.humor_barrier, schema), []);

  const invalid = structuredClone(context.humor_barrier);
  invalid.annotations.push({
    source_ref: 'test fixture',
    status: 'present',
    cue_type: 'pun',
    quote: 'test cue',
    function: 'test function',
    literal_boundary: 'test boundary'
  });
  assert.ok(
    validateJsonSchemaSubset(invalid, schema).some(error => error.includes('cue_type')),
    'schema validation must reject cue types not declared by the contract'
  );
});


test('HUMOR_BARRIER declaration validates against every schema keyword used by the contract', () => {
  const context = JSON.parse(fs.readFileSync(
    path.join(__dirname, '..', 'project-context.json'), 'utf8'
  ));
  const schema = JSON.parse(fs.readFileSync(
    path.join(__dirname, '..', 'humor-barrier', 'humor-barrier.schema.json'), 'utf8'
  ));
  assert.deepEqual(validateJsonSchemaSubset(context.humor_barrier, schema), []);

  const invalid = structuredClone(context.humor_barrier);
  invalid.annotations.push({
    source_ref: 'test fixture',
    status: 'present',
    cue_type: 'pun',
    quote: 'test cue',
    function: 'test function',
    literal_boundary: 'test boundary'
  });
  assert.ok(
    validateJsonSchemaSubset(invalid, schema).some(error => error.includes('cue_type')),
    'schema validation must reject cue types not declared by the contract'
  );
});
