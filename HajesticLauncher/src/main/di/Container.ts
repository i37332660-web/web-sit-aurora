export class Container {
  bindings = /* @__PURE__ */ new Map();
  bind(token, value) {
    if (this.bindings.has(token)) {
      throw new Error(`Container: token "${token}" is already bound`);
    }
    this.bindings.set(token, value);
  }
  resolve(token) {
    const value = this.bindings.get(token);
    if (value === void 0) {
      throw new Error(`Container: no binding for token "${token}"`);
    }
    return value;
  }
}
