var gr = {}, Se = {};
Se.byteLength = Bi;
Se.toByteArray = pi;
Se.fromByteArray = Ii;
var Nt = [], bt = [], li = typeof Uint8Array < "u" ? Uint8Array : Array, Ne = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var Qt = 0, wi = Ne.length; Qt < wi; ++Qt)
  Nt[Qt] = Ne[Qt], bt[Ne.charCodeAt(Qt)] = Qt;
bt[45] = 62;
bt[95] = 63;
function Er(s) {
  var e = s.length;
  if (e % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var u = s.indexOf("=");
  u === -1 && (u = e);
  var w = u === e ? 0 : 4 - u % 4;
  return [u, w];
}
function Bi(s) {
  var e = Er(s), u = e[0], w = e[1];
  return (u + w) * 3 / 4 - w;
}
function di(s, e, u) {
  return (e + u) * 3 / 4 - u;
}
function pi(s) {
  var e, u = Er(s), w = u[0], l = u[1], E = new li(di(s, w, l)), a = 0, g = l > 0 ? w - 4 : w, c;
  for (c = 0; c < g; c += 4)
    e = bt[s.charCodeAt(c)] << 18 | bt[s.charCodeAt(c + 1)] << 12 | bt[s.charCodeAt(c + 2)] << 6 | bt[s.charCodeAt(c + 3)], E[a++] = e >> 16 & 255, E[a++] = e >> 8 & 255, E[a++] = e & 255;
  return l === 2 && (e = bt[s.charCodeAt(c)] << 2 | bt[s.charCodeAt(c + 1)] >> 4, E[a++] = e & 255), l === 1 && (e = bt[s.charCodeAt(c)] << 10 | bt[s.charCodeAt(c + 1)] << 4 | bt[s.charCodeAt(c + 2)] >> 2, E[a++] = e >> 8 & 255, E[a++] = e & 255), E;
}
function gi(s) {
  return Nt[s >> 18 & 63] + Nt[s >> 12 & 63] + Nt[s >> 6 & 63] + Nt[s & 63];
}
function Ei(s, e, u) {
  for (var w, l = [], E = e; E < u; E += 3)
    w = (s[E] << 16 & 16711680) + (s[E + 1] << 8 & 65280) + (s[E + 2] & 255), l.push(gi(w));
  return l.join("");
}
function Ii(s) {
  for (var e, u = s.length, w = u % 3, l = [], E = 16383, a = 0, g = u - w; a < g; a += E)
    l.push(Ei(s, a, a + E > g ? g : a + E));
  return w === 1 ? (e = s[u - 1], l.push(
    Nt[e >> 2] + Nt[e << 4 & 63] + "=="
  )) : w === 2 && (e = (s[u - 2] << 8) + s[u - 1], l.push(
    Nt[e >> 10] + Nt[e >> 4 & 63] + Nt[e << 2 & 63] + "="
  )), l.join("");
}
var $e = {};
/*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */
$e.read = function(s, e, u, w, l) {
  var E, a, g = l * 8 - w - 1, c = (1 << g) - 1, p = c >> 1, B = -7, U = u ? l - 1 : 0, F = u ? -1 : 1, D = s[e + U];
  for (U += F, E = D & (1 << -B) - 1, D >>= -B, B += g; B > 0; E = E * 256 + s[e + U], U += F, B -= 8)
    ;
  for (a = E & (1 << -B) - 1, E >>= -B, B += w; B > 0; a = a * 256 + s[e + U], U += F, B -= 8)
    ;
  if (E === 0)
    E = 1 - p;
  else {
    if (E === c)
      return a ? NaN : (D ? -1 : 1) * (1 / 0);
    a = a + Math.pow(2, w), E = E - p;
  }
  return (D ? -1 : 1) * a * Math.pow(2, E - w);
};
$e.write = function(s, e, u, w, l, E) {
  var a, g, c, p = E * 8 - l - 1, B = (1 << p) - 1, U = B >> 1, F = l === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, D = w ? 0 : E - 1, T = w ? 1 : -1, A = e < 0 || e === 0 && 1 / e < 0 ? 1 : 0;
  for (e = Math.abs(e), isNaN(e) || e === 1 / 0 ? (g = isNaN(e) ? 1 : 0, a = B) : (a = Math.floor(Math.log(e) / Math.LN2), e * (c = Math.pow(2, -a)) < 1 && (a--, c *= 2), a + U >= 1 ? e += F / c : e += F * Math.pow(2, 1 - U), e * c >= 2 && (a++, c /= 2), a + U >= B ? (g = 0, a = B) : a + U >= 1 ? (g = (e * c - 1) * Math.pow(2, l), a = a + U) : (g = e * Math.pow(2, U - 1) * Math.pow(2, l), a = 0)); l >= 8; s[u + D] = g & 255, D += T, g /= 256, l -= 8)
    ;
  for (a = a << l | g, p += l; p > 0; s[u + D] = a & 255, D += T, a /= 256, p -= 8)
    ;
  s[u + D - T] |= A * 128;
};
/*!
 * The buffer module from node.js, for the browser.
 *
 * @author   Feross Aboukhadijeh <https://feross.org>
 * @license  MIT
 */
(function(s) {
  const e = Se, u = $e, w = typeof Symbol == "function" && typeof Symbol.for == "function" ? Symbol.for("nodejs.util.inspect.custom") : null;
  s.Buffer = B, s.SlowBuffer = P, s.INSPECT_MAX_BYTES = 50;
  const l = 2147483647;
  s.kMaxLength = l;
  const { Uint8Array: E, ArrayBuffer: a, SharedArrayBuffer: g } = globalThis;
  B.TYPED_ARRAY_SUPPORT = c(), !B.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error(
    "This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."
  );
  function c() {
    try {
      const o = new E(1), t = { foo: function() {
        return 42;
      } };
      return Object.setPrototypeOf(t, E.prototype), Object.setPrototypeOf(o, t), o.foo() === 42;
    } catch {
      return !1;
    }
  }
  Object.defineProperty(B.prototype, "parent", {
    enumerable: !0,
    get: function() {
      if (B.isBuffer(this))
        return this.buffer;
    }
  }), Object.defineProperty(B.prototype, "offset", {
    enumerable: !0,
    get: function() {
      if (B.isBuffer(this))
        return this.byteOffset;
    }
  });
  function p(o) {
    if (o > l)
      throw new RangeError('The value "' + o + '" is invalid for option "size"');
    const t = new E(o);
    return Object.setPrototypeOf(t, B.prototype), t;
  }
  function B(o, t, i) {
    if (typeof o == "number") {
      if (typeof t == "string")
        throw new TypeError(
          'The "string" argument must be of type string. Received type number'
        );
      return T(o);
    }
    return U(o, t, i);
  }
  B.poolSize = 8192;
  function U(o, t, i) {
    if (typeof o == "string")
      return A(o, t);
    if (a.isView(o))
      return O(o);
    if (o == null)
      throw new TypeError(
        "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof o
      );
    if (ut(o, a) || o && ut(o.buffer, a) || typeof g < "u" && (ut(o, g) || o && ut(o.buffer, g)))
      return V(o, t, i);
    if (typeof o == "number")
      throw new TypeError(
        'The "value" argument must not be of type number. Received type number'
      );
    const f = o.valueOf && o.valueOf();
    if (f != null && f !== o)
      return B.from(f, t, i);
    const I = it(o);
    if (I) return I;
    if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof o[Symbol.toPrimitive] == "function")
      return B.from(o[Symbol.toPrimitive]("string"), t, i);
    throw new TypeError(
      "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof o
    );
  }
  B.from = function(o, t, i) {
    return U(o, t, i);
  }, Object.setPrototypeOf(B.prototype, E.prototype), Object.setPrototypeOf(B, E);
  function F(o) {
    if (typeof o != "number")
      throw new TypeError('"size" argument must be of type number');
    if (o < 0)
      throw new RangeError('The value "' + o + '" is invalid for option "size"');
  }
  function D(o, t, i) {
    return F(o), o <= 0 ? p(o) : t !== void 0 ? typeof i == "string" ? p(o).fill(t, i) : p(o).fill(t) : p(o);
  }
  B.alloc = function(o, t, i) {
    return D(o, t, i);
  };
  function T(o) {
    return F(o), p(o < 0 ? 0 : J(o) | 0);
  }
  B.allocUnsafe = function(o) {
    return T(o);
  }, B.allocUnsafeSlow = function(o) {
    return T(o);
  };
  function A(o, t) {
    if ((typeof t != "string" || t === "") && (t = "utf8"), !B.isEncoding(t))
      throw new TypeError("Unknown encoding: " + t);
    const i = G(o, t) | 0;
    let f = p(i);
    const I = f.write(o, t);
    return I !== i && (f = f.slice(0, I)), f;
  }
  function _(o) {
    const t = o.length < 0 ? 0 : J(o.length) | 0, i = p(t);
    for (let f = 0; f < t; f += 1)
      i[f] = o[f] & 255;
    return i;
  }
  function O(o) {
    if (ut(o, E)) {
      const t = new E(o);
      return V(t.buffer, t.byteOffset, t.byteLength);
    }
    return _(o);
  }
  function V(o, t, i) {
    if (t < 0 || o.byteLength < t)
      throw new RangeError('"offset" is outside of buffer bounds');
    if (o.byteLength < t + (i || 0))
      throw new RangeError('"length" is outside of buffer bounds');
    let f;
    return t === void 0 && i === void 0 ? f = new E(o) : i === void 0 ? f = new E(o, t) : f = new E(o, t, i), Object.setPrototypeOf(f, B.prototype), f;
  }
  function it(o) {
    if (B.isBuffer(o)) {
      const t = J(o.length) | 0, i = p(t);
      return i.length === 0 || o.copy(i, 0, 0, t), i;
    }
    if (o.length !== void 0)
      return typeof o.length != "number" || Mt(o.length) ? p(0) : _(o);
    if (o.type === "Buffer" && Array.isArray(o.data))
      return _(o.data);
  }
  function J(o) {
    if (o >= l)
      throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + l.toString(16) + " bytes");
    return o | 0;
  }
  function P(o) {
    return +o != o && (o = 0), B.alloc(+o);
  }
  B.isBuffer = function(t) {
    return t != null && t._isBuffer === !0 && t !== B.prototype;
  }, B.compare = function(t, i) {
    if (ut(t, E) && (t = B.from(t, t.offset, t.byteLength)), ut(i, E) && (i = B.from(i, i.offset, i.byteLength)), !B.isBuffer(t) || !B.isBuffer(i))
      throw new TypeError(
        'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
      );
    if (t === i) return 0;
    let f = t.length, I = i.length;
    for (let x = 0, k = Math.min(f, I); x < k; ++x)
      if (t[x] !== i[x]) {
        f = t[x], I = i[x];
        break;
      }
    return f < I ? -1 : I < f ? 1 : 0;
  }, B.isEncoding = function(t) {
    switch (String(t).toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "latin1":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return !0;
      default:
        return !1;
    }
  }, B.concat = function(t, i) {
    if (!Array.isArray(t))
      throw new TypeError('"list" argument must be an Array of Buffers');
    if (t.length === 0)
      return B.alloc(0);
    let f;
    if (i === void 0)
      for (i = 0, f = 0; f < t.length; ++f)
        i += t[f].length;
    const I = B.allocUnsafe(i);
    let x = 0;
    for (f = 0; f < t.length; ++f) {
      let k = t[f];
      if (ut(k, E))
        x + k.length > I.length ? (B.isBuffer(k) || (k = B.from(k)), k.copy(I, x)) : E.prototype.set.call(
          I,
          k,
          x
        );
      else if (B.isBuffer(k))
        k.copy(I, x);
      else
        throw new TypeError('"list" argument must be an Array of Buffers');
      x += k.length;
    }
    return I;
  };
  function G(o, t) {
    if (B.isBuffer(o))
      return o.length;
    if (a.isView(o) || ut(o, a))
      return o.byteLength;
    if (typeof o != "string")
      throw new TypeError(
        'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof o
      );
    const i = o.length, f = arguments.length > 2 && arguments[2] === !0;
    if (!f && i === 0) return 0;
    let I = !1;
    for (; ; )
      switch (t) {
        case "ascii":
        case "latin1":
        case "binary":
          return i;
        case "utf8":
        case "utf-8":
          return Lt(o).length;
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return i * 2;
        case "hex":
          return i >>> 1;
        case "base64":
          return ct(o).length;
        default:
          if (I)
            return f ? -1 : Lt(o).length;
          t = ("" + t).toLowerCase(), I = !0;
      }
  }
  B.byteLength = G;
  function Y(o, t, i) {
    let f = !1;
    if ((t === void 0 || t < 0) && (t = 0), t > this.length || ((i === void 0 || i > this.length) && (i = this.length), i <= 0) || (i >>>= 0, t >>>= 0, i <= t))
      return "";
    for (o || (o = "utf8"); ; )
      switch (o) {
        case "hex":
          return Bt(this, t, i);
        case "utf8":
        case "utf-8":
          return nt(this, t, i);
        case "ascii":
          return Q(this, t, i);
        case "latin1":
        case "binary":
          return gt(this, t, i);
        case "base64":
          return M(this, t, i);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return _t(this, t, i);
        default:
          if (f) throw new TypeError("Unknown encoding: " + o);
          o = (o + "").toLowerCase(), f = !0;
      }
  }
  B.prototype._isBuffer = !0;
  function et(o, t, i) {
    const f = o[t];
    o[t] = o[i], o[i] = f;
  }
  B.prototype.swap16 = function() {
    const t = this.length;
    if (t % 2 !== 0)
      throw new RangeError("Buffer size must be a multiple of 16-bits");
    for (let i = 0; i < t; i += 2)
      et(this, i, i + 1);
    return this;
  }, B.prototype.swap32 = function() {
    const t = this.length;
    if (t % 4 !== 0)
      throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (let i = 0; i < t; i += 4)
      et(this, i, i + 3), et(this, i + 1, i + 2);
    return this;
  }, B.prototype.swap64 = function() {
    const t = this.length;
    if (t % 8 !== 0)
      throw new RangeError("Buffer size must be a multiple of 64-bits");
    for (let i = 0; i < t; i += 8)
      et(this, i, i + 7), et(this, i + 1, i + 6), et(this, i + 2, i + 5), et(this, i + 3, i + 4);
    return this;
  }, B.prototype.toString = function() {
    const t = this.length;
    return t === 0 ? "" : arguments.length === 0 ? nt(this, 0, t) : Y.apply(this, arguments);
  }, B.prototype.toLocaleString = B.prototype.toString, B.prototype.equals = function(t) {
    if (!B.isBuffer(t)) throw new TypeError("Argument must be a Buffer");
    return this === t ? !0 : B.compare(this, t) === 0;
  }, B.prototype.inspect = function() {
    let t = "";
    const i = s.INSPECT_MAX_BYTES;
    return t = this.toString("hex", 0, i).replace(/(.{2})/g, "$1 ").trim(), this.length > i && (t += " ... "), "<Buffer " + t + ">";
  }, w && (B.prototype[w] = B.prototype.inspect), B.prototype.compare = function(t, i, f, I, x) {
    if (ut(t, E) && (t = B.from(t, t.offset, t.byteLength)), !B.isBuffer(t))
      throw new TypeError(
        'The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof t
      );
    if (i === void 0 && (i = 0), f === void 0 && (f = t ? t.length : 0), I === void 0 && (I = 0), x === void 0 && (x = this.length), i < 0 || f > t.length || I < 0 || x > this.length)
      throw new RangeError("out of range index");
    if (I >= x && i >= f)
      return 0;
    if (I >= x)
      return -1;
    if (i >= f)
      return 1;
    if (i >>>= 0, f >>>= 0, I >>>= 0, x >>>= 0, this === t) return 0;
    let k = x - I, L = f - i;
    const W = Math.min(k, L), j = this.slice(I, x), X = t.slice(i, f);
    for (let z = 0; z < W; ++z)
      if (j[z] !== X[z]) {
        k = j[z], L = X[z];
        break;
      }
    return k < L ? -1 : L < k ? 1 : 0;
  };
  function wt(o, t, i, f, I) {
    if (o.length === 0) return -1;
    if (typeof i == "string" ? (f = i, i = 0) : i > 2147483647 ? i = 2147483647 : i < -2147483648 && (i = -2147483648), i = +i, Mt(i) && (i = I ? 0 : o.length - 1), i < 0 && (i = o.length + i), i >= o.length) {
      if (I) return -1;
      i = o.length - 1;
    } else if (i < 0)
      if (I) i = 0;
      else return -1;
    if (typeof t == "string" && (t = B.from(t, f)), B.isBuffer(t))
      return t.length === 0 ? -1 : xt(o, t, i, f, I);
    if (typeof t == "number")
      return t = t & 255, typeof E.prototype.indexOf == "function" ? I ? E.prototype.indexOf.call(o, t, i) : E.prototype.lastIndexOf.call(o, t, i) : xt(o, [t], i, f, I);
    throw new TypeError("val must be string, number or Buffer");
  }
  function xt(o, t, i, f, I) {
    let x = 1, k = o.length, L = t.length;
    if (f !== void 0 && (f = String(f).toLowerCase(), f === "ucs2" || f === "ucs-2" || f === "utf16le" || f === "utf-16le")) {
      if (o.length < 2 || t.length < 2)
        return -1;
      x = 2, k /= 2, L /= 2, i /= 2;
    }
    function W(X, z) {
      return x === 1 ? X[z] : X.readUInt16BE(z * x);
    }
    let j;
    if (I) {
      let X = -1;
      for (j = i; j < k; j++)
        if (W(o, j) === W(t, X === -1 ? 0 : j - X)) {
          if (X === -1 && (X = j), j - X + 1 === L) return X * x;
        } else
          X !== -1 && (j -= j - X), X = -1;
    } else
      for (i + L > k && (i = k - L), j = i; j >= 0; j--) {
        let X = !0;
        for (let z = 0; z < L; z++)
          if (W(o, j + z) !== W(t, z)) {
            X = !1;
            break;
          }
        if (X) return j;
      }
    return -1;
  }
  B.prototype.includes = function(t, i, f) {
    return this.indexOf(t, i, f) !== -1;
  }, B.prototype.indexOf = function(t, i, f) {
    return wt(this, t, i, f, !0);
  }, B.prototype.lastIndexOf = function(t, i, f) {
    return wt(this, t, i, f, !1);
  };
  function mt(o, t, i, f) {
    i = Number(i) || 0;
    const I = o.length - i;
    f ? (f = Number(f), f > I && (f = I)) : f = I;
    const x = t.length;
    f > x / 2 && (f = x / 2);
    let k;
    for (k = 0; k < f; ++k) {
      const L = parseInt(t.substr(k * 2, 2), 16);
      if (Mt(L)) return k;
      o[i + k] = L;
    }
    return k;
  }
  function Ut(o, t, i, f) {
    return Ft(Lt(t, o.length - i), o, i, f);
  }
  function m(o, t, i, f) {
    return Ft(Et(t), o, i, f);
  }
  function R(o, t, i, f) {
    return Ft(ct(t), o, i, f);
  }
  function N(o, t, i, f) {
    return Ft(C(t, o.length - i), o, i, f);
  }
  B.prototype.write = function(t, i, f, I) {
    if (i === void 0)
      I = "utf8", f = this.length, i = 0;
    else if (f === void 0 && typeof i == "string")
      I = i, f = this.length, i = 0;
    else if (isFinite(i))
      i = i >>> 0, isFinite(f) ? (f = f >>> 0, I === void 0 && (I = "utf8")) : (I = f, f = void 0);
    else
      throw new Error(
        "Buffer.write(string, encoding, offset[, length]) is no longer supported"
      );
    const x = this.length - i;
    if ((f === void 0 || f > x) && (f = x), t.length > 0 && (f < 0 || i < 0) || i > this.length)
      throw new RangeError("Attempt to write outside buffer bounds");
    I || (I = "utf8");
    let k = !1;
    for (; ; )
      switch (I) {
        case "hex":
          return mt(this, t, i, f);
        case "utf8":
        case "utf-8":
          return Ut(this, t, i, f);
        case "ascii":
        case "latin1":
        case "binary":
          return m(this, t, i, f);
        case "base64":
          return R(this, t, i, f);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return N(this, t, i, f);
        default:
          if (k) throw new TypeError("Unknown encoding: " + I);
          I = ("" + I).toLowerCase(), k = !0;
      }
  }, B.prototype.toJSON = function() {
    return {
      type: "Buffer",
      data: Array.prototype.slice.call(this._arr || this, 0)
    };
  };
  function M(o, t, i) {
    return t === 0 && i === o.length ? e.fromByteArray(o) : e.fromByteArray(o.slice(t, i));
  }
  function nt(o, t, i) {
    i = Math.min(o.length, i);
    const f = [];
    let I = t;
    for (; I < i; ) {
      const x = o[I];
      let k = null, L = x > 239 ? 4 : x > 223 ? 3 : x > 191 ? 2 : 1;
      if (I + L <= i) {
        let W, j, X, z;
        switch (L) {
          case 1:
            x < 128 && (k = x);
            break;
          case 2:
            W = o[I + 1], (W & 192) === 128 && (z = (x & 31) << 6 | W & 63, z > 127 && (k = z));
            break;
          case 3:
            W = o[I + 1], j = o[I + 2], (W & 192) === 128 && (j & 192) === 128 && (z = (x & 15) << 12 | (W & 63) << 6 | j & 63, z > 2047 && (z < 55296 || z > 57343) && (k = z));
            break;
          case 4:
            W = o[I + 1], j = o[I + 2], X = o[I + 3], (W & 192) === 128 && (j & 192) === 128 && (X & 192) === 128 && (z = (x & 15) << 18 | (W & 63) << 12 | (j & 63) << 6 | X & 63, z > 65535 && z < 1114112 && (k = z));
        }
      }
      k === null ? (k = 65533, L = 1) : k > 65535 && (k -= 65536, f.push(k >>> 10 & 1023 | 55296), k = 56320 | k & 1023), f.push(k), I += L;
    }
    return tt(f);
  }
  const Z = 4096;
  function tt(o) {
    const t = o.length;
    if (t <= Z)
      return String.fromCharCode.apply(String, o);
    let i = "", f = 0;
    for (; f < t; )
      i += String.fromCharCode.apply(
        String,
        o.slice(f, f += Z)
      );
    return i;
  }
  function Q(o, t, i) {
    let f = "";
    i = Math.min(o.length, i);
    for (let I = t; I < i; ++I)
      f += String.fromCharCode(o[I] & 127);
    return f;
  }
  function gt(o, t, i) {
    let f = "";
    i = Math.min(o.length, i);
    for (let I = t; I < i; ++I)
      f += String.fromCharCode(o[I]);
    return f;
  }
  function Bt(o, t, i) {
    const f = o.length;
    (!t || t < 0) && (t = 0), (!i || i < 0 || i > f) && (i = f);
    let I = "";
    for (let x = t; x < i; ++x)
      I += Zt[o[x]];
    return I;
  }
  function _t(o, t, i) {
    const f = o.slice(t, i);
    let I = "";
    for (let x = 0; x < f.length - 1; x += 2)
      I += String.fromCharCode(f[x] + f[x + 1] * 256);
    return I;
  }
  B.prototype.slice = function(t, i) {
    const f = this.length;
    t = ~~t, i = i === void 0 ? f : ~~i, t < 0 ? (t += f, t < 0 && (t = 0)) : t > f && (t = f), i < 0 ? (i += f, i < 0 && (i = 0)) : i > f && (i = f), i < t && (i = t);
    const I = this.subarray(t, i);
    return Object.setPrototypeOf(I, B.prototype), I;
  };
  function H(o, t, i) {
    if (o % 1 !== 0 || o < 0) throw new RangeError("offset is not uint");
    if (o + t > i) throw new RangeError("Trying to access beyond buffer length");
  }
  B.prototype.readUintLE = B.prototype.readUIntLE = function(t, i, f) {
    t = t >>> 0, i = i >>> 0, f || H(t, i, this.length);
    let I = this[t], x = 1, k = 0;
    for (; ++k < i && (x *= 256); )
      I += this[t + k] * x;
    return I;
  }, B.prototype.readUintBE = B.prototype.readUIntBE = function(t, i, f) {
    t = t >>> 0, i = i >>> 0, f || H(t, i, this.length);
    let I = this[t + --i], x = 1;
    for (; i > 0 && (x *= 256); )
      I += this[t + --i] * x;
    return I;
  }, B.prototype.readUint8 = B.prototype.readUInt8 = function(t, i) {
    return t = t >>> 0, i || H(t, 1, this.length), this[t];
  }, B.prototype.readUint16LE = B.prototype.readUInt16LE = function(t, i) {
    return t = t >>> 0, i || H(t, 2, this.length), this[t] | this[t + 1] << 8;
  }, B.prototype.readUint16BE = B.prototype.readUInt16BE = function(t, i) {
    return t = t >>> 0, i || H(t, 2, this.length), this[t] << 8 | this[t + 1];
  }, B.prototype.readUint32LE = B.prototype.readUInt32LE = function(t, i) {
    return t = t >>> 0, i || H(t, 4, this.length), (this[t] | this[t + 1] << 8 | this[t + 2] << 16) + this[t + 3] * 16777216;
  }, B.prototype.readUint32BE = B.prototype.readUInt32BE = function(t, i) {
    return t = t >>> 0, i || H(t, 4, this.length), this[t] * 16777216 + (this[t + 1] << 16 | this[t + 2] << 8 | this[t + 3]);
  }, B.prototype.readBigUInt64LE = ht(function(t) {
    t = t >>> 0, yt(t, "offset");
    const i = this[t], f = this[t + 7];
    (i === void 0 || f === void 0) && kt(t, this.length - 8);
    const I = i + this[++t] * 2 ** 8 + this[++t] * 2 ** 16 + this[++t] * 2 ** 24, x = this[++t] + this[++t] * 2 ** 8 + this[++t] * 2 ** 16 + f * 2 ** 24;
    return BigInt(I) + (BigInt(x) << BigInt(32));
  }), B.prototype.readBigUInt64BE = ht(function(t) {
    t = t >>> 0, yt(t, "offset");
    const i = this[t], f = this[t + 7];
    (i === void 0 || f === void 0) && kt(t, this.length - 8);
    const I = i * 2 ** 24 + this[++t] * 2 ** 16 + this[++t] * 2 ** 8 + this[++t], x = this[++t] * 2 ** 24 + this[++t] * 2 ** 16 + this[++t] * 2 ** 8 + f;
    return (BigInt(I) << BigInt(32)) + BigInt(x);
  }), B.prototype.readIntLE = function(t, i, f) {
    t = t >>> 0, i = i >>> 0, f || H(t, i, this.length);
    let I = this[t], x = 1, k = 0;
    for (; ++k < i && (x *= 256); )
      I += this[t + k] * x;
    return x *= 128, I >= x && (I -= Math.pow(2, 8 * i)), I;
  }, B.prototype.readIntBE = function(t, i, f) {
    t = t >>> 0, i = i >>> 0, f || H(t, i, this.length);
    let I = i, x = 1, k = this[t + --I];
    for (; I > 0 && (x *= 256); )
      k += this[t + --I] * x;
    return x *= 128, k >= x && (k -= Math.pow(2, 8 * i)), k;
  }, B.prototype.readInt8 = function(t, i) {
    return t = t >>> 0, i || H(t, 1, this.length), this[t] & 128 ? (255 - this[t] + 1) * -1 : this[t];
  }, B.prototype.readInt16LE = function(t, i) {
    t = t >>> 0, i || H(t, 2, this.length);
    const f = this[t] | this[t + 1] << 8;
    return f & 32768 ? f | 4294901760 : f;
  }, B.prototype.readInt16BE = function(t, i) {
    t = t >>> 0, i || H(t, 2, this.length);
    const f = this[t + 1] | this[t] << 8;
    return f & 32768 ? f | 4294901760 : f;
  }, B.prototype.readInt32LE = function(t, i) {
    return t = t >>> 0, i || H(t, 4, this.length), this[t] | this[t + 1] << 8 | this[t + 2] << 16 | this[t + 3] << 24;
  }, B.prototype.readInt32BE = function(t, i) {
    return t = t >>> 0, i || H(t, 4, this.length), this[t] << 24 | this[t + 1] << 16 | this[t + 2] << 8 | this[t + 3];
  }, B.prototype.readBigInt64LE = ht(function(t) {
    t = t >>> 0, yt(t, "offset");
    const i = this[t], f = this[t + 7];
    (i === void 0 || f === void 0) && kt(t, this.length - 8);
    const I = this[t + 4] + this[t + 5] * 2 ** 8 + this[t + 6] * 2 ** 16 + (f << 24);
    return (BigInt(I) << BigInt(32)) + BigInt(i + this[++t] * 2 ** 8 + this[++t] * 2 ** 16 + this[++t] * 2 ** 24);
  }), B.prototype.readBigInt64BE = ht(function(t) {
    t = t >>> 0, yt(t, "offset");
    const i = this[t], f = this[t + 7];
    (i === void 0 || f === void 0) && kt(t, this.length - 8);
    const I = (i << 24) + // Overflow
    this[++t] * 2 ** 16 + this[++t] * 2 ** 8 + this[++t];
    return (BigInt(I) << BigInt(32)) + BigInt(this[++t] * 2 ** 24 + this[++t] * 2 ** 16 + this[++t] * 2 ** 8 + f);
  }), B.prototype.readFloatLE = function(t, i) {
    return t = t >>> 0, i || H(t, 4, this.length), u.read(this, t, !0, 23, 4);
  }, B.prototype.readFloatBE = function(t, i) {
    return t = t >>> 0, i || H(t, 4, this.length), u.read(this, t, !1, 23, 4);
  }, B.prototype.readDoubleLE = function(t, i) {
    return t = t >>> 0, i || H(t, 8, this.length), u.read(this, t, !0, 52, 8);
  }, B.prototype.readDoubleBE = function(t, i) {
    return t = t >>> 0, i || H(t, 8, this.length), u.read(this, t, !1, 52, 8);
  };
  function rt(o, t, i, f, I, x) {
    if (!B.isBuffer(o)) throw new TypeError('"buffer" argument must be a Buffer instance');
    if (t > I || t < x) throw new RangeError('"value" argument is out of bounds');
    if (i + f > o.length) throw new RangeError("Index out of range");
  }
  B.prototype.writeUintLE = B.prototype.writeUIntLE = function(t, i, f, I) {
    if (t = +t, i = i >>> 0, f = f >>> 0, !I) {
      const L = Math.pow(2, 8 * f) - 1;
      rt(this, t, i, f, L, 0);
    }
    let x = 1, k = 0;
    for (this[i] = t & 255; ++k < f && (x *= 256); )
      this[i + k] = t / x & 255;
    return i + f;
  }, B.prototype.writeUintBE = B.prototype.writeUIntBE = function(t, i, f, I) {
    if (t = +t, i = i >>> 0, f = f >>> 0, !I) {
      const L = Math.pow(2, 8 * f) - 1;
      rt(this, t, i, f, L, 0);
    }
    let x = f - 1, k = 1;
    for (this[i + x] = t & 255; --x >= 0 && (k *= 256); )
      this[i + x] = t / k & 255;
    return i + f;
  }, B.prototype.writeUint8 = B.prototype.writeUInt8 = function(t, i, f) {
    return t = +t, i = i >>> 0, f || rt(this, t, i, 1, 255, 0), this[i] = t & 255, i + 1;
  }, B.prototype.writeUint16LE = B.prototype.writeUInt16LE = function(t, i, f) {
    return t = +t, i = i >>> 0, f || rt(this, t, i, 2, 65535, 0), this[i] = t & 255, this[i + 1] = t >>> 8, i + 2;
  }, B.prototype.writeUint16BE = B.prototype.writeUInt16BE = function(t, i, f) {
    return t = +t, i = i >>> 0, f || rt(this, t, i, 2, 65535, 0), this[i] = t >>> 8, this[i + 1] = t & 255, i + 2;
  }, B.prototype.writeUint32LE = B.prototype.writeUInt32LE = function(t, i, f) {
    return t = +t, i = i >>> 0, f || rt(this, t, i, 4, 4294967295, 0), this[i + 3] = t >>> 24, this[i + 2] = t >>> 16, this[i + 1] = t >>> 8, this[i] = t & 255, i + 4;
  }, B.prototype.writeUint32BE = B.prototype.writeUInt32BE = function(t, i, f) {
    return t = +t, i = i >>> 0, f || rt(this, t, i, 4, 4294967295, 0), this[i] = t >>> 24, this[i + 1] = t >>> 16, this[i + 2] = t >>> 8, this[i + 3] = t & 255, i + 4;
  };
  function Tt(o, t, i, f, I) {
    zt(t, f, I, o, i, 7);
    let x = Number(t & BigInt(4294967295));
    o[i++] = x, x = x >> 8, o[i++] = x, x = x >> 8, o[i++] = x, x = x >> 8, o[i++] = x;
    let k = Number(t >> BigInt(32) & BigInt(4294967295));
    return o[i++] = k, k = k >> 8, o[i++] = k, k = k >> 8, o[i++] = k, k = k >> 8, o[i++] = k, i;
  }
  function Ct(o, t, i, f, I) {
    zt(t, f, I, o, i, 7);
    let x = Number(t & BigInt(4294967295));
    o[i + 7] = x, x = x >> 8, o[i + 6] = x, x = x >> 8, o[i + 5] = x, x = x >> 8, o[i + 4] = x;
    let k = Number(t >> BigInt(32) & BigInt(4294967295));
    return o[i + 3] = k, k = k >> 8, o[i + 2] = k, k = k >> 8, o[i + 1] = k, k = k >> 8, o[i] = k, i + 8;
  }
  B.prototype.writeBigUInt64LE = ht(function(t, i = 0) {
    return Tt(this, t, i, BigInt(0), BigInt("0xffffffffffffffff"));
  }), B.prototype.writeBigUInt64BE = ht(function(t, i = 0) {
    return Ct(this, t, i, BigInt(0), BigInt("0xffffffffffffffff"));
  }), B.prototype.writeIntLE = function(t, i, f, I) {
    if (t = +t, i = i >>> 0, !I) {
      const W = Math.pow(2, 8 * f - 1);
      rt(this, t, i, f, W - 1, -W);
    }
    let x = 0, k = 1, L = 0;
    for (this[i] = t & 255; ++x < f && (k *= 256); )
      t < 0 && L === 0 && this[i + x - 1] !== 0 && (L = 1), this[i + x] = (t / k >> 0) - L & 255;
    return i + f;
  }, B.prototype.writeIntBE = function(t, i, f, I) {
    if (t = +t, i = i >>> 0, !I) {
      const W = Math.pow(2, 8 * f - 1);
      rt(this, t, i, f, W - 1, -W);
    }
    let x = f - 1, k = 1, L = 0;
    for (this[i + x] = t & 255; --x >= 0 && (k *= 256); )
      t < 0 && L === 0 && this[i + x + 1] !== 0 && (L = 1), this[i + x] = (t / k >> 0) - L & 255;
    return i + f;
  }, B.prototype.writeInt8 = function(t, i, f) {
    return t = +t, i = i >>> 0, f || rt(this, t, i, 1, 127, -128), t < 0 && (t = 255 + t + 1), this[i] = t & 255, i + 1;
  }, B.prototype.writeInt16LE = function(t, i, f) {
    return t = +t, i = i >>> 0, f || rt(this, t, i, 2, 32767, -32768), this[i] = t & 255, this[i + 1] = t >>> 8, i + 2;
  }, B.prototype.writeInt16BE = function(t, i, f) {
    return t = +t, i = i >>> 0, f || rt(this, t, i, 2, 32767, -32768), this[i] = t >>> 8, this[i + 1] = t & 255, i + 2;
  }, B.prototype.writeInt32LE = function(t, i, f) {
    return t = +t, i = i >>> 0, f || rt(this, t, i, 4, 2147483647, -2147483648), this[i] = t & 255, this[i + 1] = t >>> 8, this[i + 2] = t >>> 16, this[i + 3] = t >>> 24, i + 4;
  }, B.prototype.writeInt32BE = function(t, i, f) {
    return t = +t, i = i >>> 0, f || rt(this, t, i, 4, 2147483647, -2147483648), t < 0 && (t = 4294967295 + t + 1), this[i] = t >>> 24, this[i + 1] = t >>> 16, this[i + 2] = t >>> 8, this[i + 3] = t & 255, i + 4;
  }, B.prototype.writeBigInt64LE = ht(function(t, i = 0) {
    return Tt(this, t, i, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
  }), B.prototype.writeBigInt64BE = ht(function(t, i = 0) {
    return Ct(this, t, i, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
  });
  function Ot(o, t, i, f, I, x) {
    if (i + f > o.length) throw new RangeError("Index out of range");
    if (i < 0) throw new RangeError("Index out of range");
  }
  function Vt(o, t, i, f, I) {
    return t = +t, i = i >>> 0, I || Ot(o, t, i, 4), u.write(o, t, i, f, 23, 4), i + 4;
  }
  B.prototype.writeFloatLE = function(t, i, f) {
    return Vt(this, t, i, !0, f);
  }, B.prototype.writeFloatBE = function(t, i, f) {
    return Vt(this, t, i, !1, f);
  };
  function At(o, t, i, f, I) {
    return t = +t, i = i >>> 0, I || Ot(o, t, i, 8), u.write(o, t, i, f, 52, 8), i + 8;
  }
  B.prototype.writeDoubleLE = function(t, i, f) {
    return At(this, t, i, !0, f);
  }, B.prototype.writeDoubleBE = function(t, i, f) {
    return At(this, t, i, !1, f);
  }, B.prototype.copy = function(t, i, f, I) {
    if (!B.isBuffer(t)) throw new TypeError("argument should be a Buffer");
    if (f || (f = 0), !I && I !== 0 && (I = this.length), i >= t.length && (i = t.length), i || (i = 0), I > 0 && I < f && (I = f), I === f || t.length === 0 || this.length === 0) return 0;
    if (i < 0)
      throw new RangeError("targetStart out of bounds");
    if (f < 0 || f >= this.length) throw new RangeError("Index out of range");
    if (I < 0) throw new RangeError("sourceEnd out of bounds");
    I > this.length && (I = this.length), t.length - i < I - f && (I = t.length - i + f);
    const x = I - f;
    return this === t && typeof E.prototype.copyWithin == "function" ? this.copyWithin(i, f, I) : E.prototype.set.call(
      t,
      this.subarray(f, I),
      i
    ), x;
  }, B.prototype.fill = function(t, i, f, I) {
    if (typeof t == "string") {
      if (typeof i == "string" ? (I = i, i = 0, f = this.length) : typeof f == "string" && (I = f, f = this.length), I !== void 0 && typeof I != "string")
        throw new TypeError("encoding must be a string");
      if (typeof I == "string" && !B.isEncoding(I))
        throw new TypeError("Unknown encoding: " + I);
      if (t.length === 1) {
        const k = t.charCodeAt(0);
        (I === "utf8" && k < 128 || I === "latin1") && (t = k);
      }
    } else typeof t == "number" ? t = t & 255 : typeof t == "boolean" && (t = Number(t));
    if (i < 0 || this.length < i || this.length < f)
      throw new RangeError("Out of range index");
    if (f <= i)
      return this;
    i = i >>> 0, f = f === void 0 ? this.length : f >>> 0, t || (t = 0);
    let x;
    if (typeof t == "number")
      for (x = i; x < f; ++x)
        this[x] = t;
    else {
      const k = B.isBuffer(t) ? t : B.from(t, I), L = k.length;
      if (L === 0)
        throw new TypeError('The value "' + t + '" is invalid for argument "value"');
      for (x = 0; x < f - i; ++x)
        this[x + i] = k[x % L];
    }
    return this;
  };
  const dt = {};
  function Rt(o, t, i) {
    dt[o] = class extends i {
      constructor() {
        super(), Object.defineProperty(this, "message", {
          value: t.apply(this, arguments),
          writable: !0,
          configurable: !0
        }), this.name = `${this.name} [${o}]`, this.stack, delete this.name;
      }
      get code() {
        return o;
      }
      set code(I) {
        Object.defineProperty(this, "code", {
          configurable: !0,
          enumerable: !0,
          value: I,
          writable: !0
        });
      }
      toString() {
        return `${this.name} [${o}]: ${this.message}`;
      }
    };
  }
  Rt(
    "ERR_BUFFER_OUT_OF_BOUNDS",
    function(o) {
      return o ? `${o} is outside of buffer bounds` : "Attempt to access memory outside buffer bounds";
    },
    RangeError
  ), Rt(
    "ERR_INVALID_ARG_TYPE",
    function(o, t) {
      return `The "${o}" argument must be of type number. Received type ${typeof t}`;
    },
    TypeError
  ), Rt(
    "ERR_OUT_OF_RANGE",
    function(o, t, i) {
      let f = `The value of "${o}" is out of range.`, I = i;
      return Number.isInteger(i) && Math.abs(i) > 2 ** 32 ? I = Dt(String(i)) : typeof i == "bigint" && (I = String(i), (i > BigInt(2) ** BigInt(32) || i < -(BigInt(2) ** BigInt(32))) && (I = Dt(I)), I += "n"), f += ` It must be ${t}. Received ${I}`, f;
    },
    RangeError
  );
  function Dt(o) {
    let t = "", i = o.length;
    const f = o[0] === "-" ? 1 : 0;
    for (; i >= f + 4; i -= 3)
      t = `_${o.slice(i - 3, i)}${t}`;
    return `${o.slice(0, i)}${t}`;
  }
  function Jt(o, t, i) {
    yt(t, "offset"), (o[t] === void 0 || o[t + i] === void 0) && kt(t, o.length - (i + 1));
  }
  function zt(o, t, i, f, I, x) {
    if (o > i || o < t) {
      const k = typeof t == "bigint" ? "n" : "";
      let L;
      throw t === 0 || t === BigInt(0) ? L = `>= 0${k} and < 2${k} ** ${(x + 1) * 8}${k}` : L = `>= -(2${k} ** ${(x + 1) * 8 - 1}${k}) and < 2 ** ${(x + 1) * 8 - 1}${k}`, new dt.ERR_OUT_OF_RANGE("value", L, o);
    }
    Jt(f, I, x);
  }
  function yt(o, t) {
    if (typeof o != "number")
      throw new dt.ERR_INVALID_ARG_TYPE(t, "number", o);
  }
  function kt(o, t, i) {
    throw Math.floor(o) !== o ? (yt(o, i), new dt.ERR_OUT_OF_RANGE("offset", "an integer", o)) : t < 0 ? new dt.ERR_BUFFER_OUT_OF_BOUNDS() : new dt.ERR_OUT_OF_RANGE(
      "offset",
      `>= 0 and <= ${t}`,
      o
    );
  }
  const $t = /[^+/0-9A-Za-z-_]/g;
  function qt(o) {
    if (o = o.split("=")[0], o = o.trim().replace($t, ""), o.length < 2) return "";
    for (; o.length % 4 !== 0; )
      o = o + "=";
    return o;
  }
  function Lt(o, t) {
    t = t || 1 / 0;
    let i;
    const f = o.length;
    let I = null;
    const x = [];
    for (let k = 0; k < f; ++k) {
      if (i = o.charCodeAt(k), i > 55295 && i < 57344) {
        if (!I) {
          if (i > 56319) {
            (t -= 3) > -1 && x.push(239, 191, 189);
            continue;
          } else if (k + 1 === f) {
            (t -= 3) > -1 && x.push(239, 191, 189);
            continue;
          }
          I = i;
          continue;
        }
        if (i < 56320) {
          (t -= 3) > -1 && x.push(239, 191, 189), I = i;
          continue;
        }
        i = (I - 55296 << 10 | i - 56320) + 65536;
      } else I && (t -= 3) > -1 && x.push(239, 191, 189);
      if (I = null, i < 128) {
        if ((t -= 1) < 0) break;
        x.push(i);
      } else if (i < 2048) {
        if ((t -= 2) < 0) break;
        x.push(
          i >> 6 | 192,
          i & 63 | 128
        );
      } else if (i < 65536) {
        if ((t -= 3) < 0) break;
        x.push(
          i >> 12 | 224,
          i >> 6 & 63 | 128,
          i & 63 | 128
        );
      } else if (i < 1114112) {
        if ((t -= 4) < 0) break;
        x.push(
          i >> 18 | 240,
          i >> 12 & 63 | 128,
          i >> 6 & 63 | 128,
          i & 63 | 128
        );
      } else
        throw new Error("Invalid code point");
    }
    return x;
  }
  function Et(o) {
    const t = [];
    for (let i = 0; i < o.length; ++i)
      t.push(o.charCodeAt(i) & 255);
    return t;
  }
  function C(o, t) {
    let i, f, I;
    const x = [];
    for (let k = 0; k < o.length && !((t -= 2) < 0); ++k)
      i = o.charCodeAt(k), f = i >> 8, I = i % 256, x.push(I), x.push(f);
    return x;
  }
  function ct(o) {
    return e.toByteArray(qt(o));
  }
  function Ft(o, t, i, f) {
    let I;
    for (I = 0; I < f && !(I + i >= t.length || I >= o.length); ++I)
      t[I + i] = o[I];
    return I;
  }
  function ut(o, t) {
    return o instanceof t || o != null && o.constructor != null && o.constructor.name != null && o.constructor.name === t.name;
  }
  function Mt(o) {
    return o !== o;
  }
  const Zt = (function() {
    const o = "0123456789abcdef", t = new Array(256);
    for (let i = 0; i < 16; ++i) {
      const f = i * 16;
      for (let I = 0; I < 16; ++I)
        t[f + I] = o[i] + o[I];
    }
    return t;
  })();
  function ht(o) {
    return typeof BigInt > "u" ? d : o;
  }
  function d() {
    throw new Error("BigInt not supported");
  }
})(gr);
const v = gr.Buffer;
var xi = 20, Ui = 1, Ht = 1e6, rr = 1e6, bi = -7, yi = 21, ki = !1, ce = "[big.js] ", Wt = ce + "Invalid ", me = Wt + "decimal places", Si = Wt + "rounding mode", Ir = ce + "Division by zero", q = {}, vt = void 0, mi = /^-?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i;
function xr() {
  function s(e) {
    var u = this;
    if (!(u instanceof s))
      return e === vt && arguments.length === 0 ? xr() : new s(e);
    if (e instanceof s)
      u.s = e.s, u.e = e.e, u.c = e.c.slice();
    else {
      if (typeof e != "string") {
        if (s.strict === !0 && typeof e != "bigint")
          throw TypeError(Wt + "value");
        e = e === 0 && 1 / e < 0 ? "-0" : String(e);
      }
      Ai(u, e);
    }
    u.constructor = s;
  }
  return s.prototype = q, s.DP = xi, s.RM = Ui, s.NE = bi, s.PE = yi, s.strict = ki, s.roundDown = 0, s.roundHalfUp = 1, s.roundHalfEven = 2, s.roundUp = 3, s;
}
function Ai(s, e) {
  var u, w, l;
  if (!mi.test(e))
    throw Error(Wt + "number");
  for (s.s = e.charAt(0) == "-" ? (e = e.slice(1), -1) : 1, (u = e.indexOf(".")) > -1 && (e = e.replace(".", "")), (w = e.search(/e/i)) > 0 ? (u < 0 && (u = w), u += +e.slice(w + 1), e = e.substring(0, w)) : u < 0 && (u = e.length), l = e.length, w = 0; w < l && e.charAt(w) == "0"; ) ++w;
  if (w == l)
    s.c = [s.e = 0];
  else {
    for (; l > 0 && e.charAt(--l) == "0"; ) ;
    for (s.e = u - w - 1, s.c = [], u = 0; w <= l; ) s.c[u++] = +e.charAt(w++);
  }
  return s;
}
function Xt(s, e, u, w) {
  var l = s.c;
  if (u === vt && (u = s.constructor.RM), u !== 0 && u !== 1 && u !== 2 && u !== 3)
    throw Error(Si);
  if (e < 1)
    w = u === 3 && (w || !!l[0]) || e === 0 && (u === 1 && l[0] >= 5 || u === 2 && (l[0] > 5 || l[0] === 5 && (w || l[1] !== vt))), l.length = 1, w ? (s.e = s.e - e + 1, l[0] = 1) : l[0] = s.e = 0;
  else if (e < l.length) {
    if (w = u === 1 && l[e] >= 5 || u === 2 && (l[e] > 5 || l[e] === 5 && (w || l[e + 1] !== vt || l[e - 1] & 1)) || u === 3 && (w || !!l[0]), l.length = e, w) {
      for (; ++l[--e] > 9; )
        if (l[e] = 0, e === 0) {
          ++s.e, l.unshift(1);
          break;
        }
    }
    for (e = l.length; !l[--e]; ) l.pop();
  }
  return s;
}
function Yt(s, e, u) {
  var w = s.e, l = s.c.join(""), E = l.length;
  if (e)
    l = l.charAt(0) + (E > 1 ? "." + l.slice(1) : "") + (w < 0 ? "e" : "e+") + w;
  else if (w < 0) {
    for (; ++w; ) l = "0" + l;
    l = "0." + l;
  } else if (w > 0)
    if (++w > E)
      for (w -= E; w--; ) l += "0";
    else w < E && (l = l.slice(0, w) + "." + l.slice(w));
  else E > 1 && (l = l.charAt(0) + "." + l.slice(1));
  return s.s < 0 && u ? "-" + l : l;
}
q.abs = function() {
  var s = new this.constructor(this);
  return s.s = 1, s;
};
q.cmp = function(s) {
  var e, u = this, w = u.c, l = (s = new u.constructor(s)).c, E = u.s, a = s.s, g = u.e, c = s.e;
  if (!w[0] || !l[0]) return w[0] ? E : l[0] ? -a : 0;
  if (E != a) return E;
  if (e = E < 0, g != c) return g > c ^ e ? 1 : -1;
  for (a = (g = w.length) < (c = l.length) ? g : c, E = -1; ++E < a; )
    if (w[E] != l[E]) return w[E] > l[E] ^ e ? 1 : -1;
  return g == c ? 0 : g > c ^ e ? 1 : -1;
};
q.div = function(s) {
  var e = this, u = e.constructor, w = e.c, l = (s = new u(s)).c, E = e.s == s.s ? 1 : -1, a = u.DP;
  if (a !== ~~a || a < 0 || a > Ht)
    throw Error(me);
  if (!l[0])
    throw Error(Ir);
  if (!w[0])
    return s.s = E, s.c = [s.e = 0], s;
  var g, c, p, B, U, F = l.slice(), D = g = l.length, T = w.length, A = w.slice(0, g), _ = A.length, O = s, V = O.c = [], it = 0, J = a + (O.e = e.e - s.e) + 1;
  for (O.s = E, E = J < 0 ? 0 : J, F.unshift(0); _++ < g; ) A.push(0);
  do {
    for (p = 0; p < 10; p++) {
      if (g != (_ = A.length))
        B = g > _ ? 1 : -1;
      else
        for (U = -1, B = 0; ++U < g; )
          if (l[U] != A[U]) {
            B = l[U] > A[U] ? 1 : -1;
            break;
          }
      if (B < 0) {
        for (c = _ == g ? l : F; _; ) {
          if (A[--_] < c[_]) {
            for (U = _; U && !A[--U]; ) A[U] = 9;
            --A[U], A[_] += 10;
          }
          A[_] -= c[_];
        }
        for (; !A[0]; ) A.shift();
      } else
        break;
    }
    V[it++] = B ? p : ++p, A[0] && B ? A[_] = w[D] || 0 : A = [w[D]];
  } while ((D++ < T || A[0] !== vt) && E--);
  return !V[0] && it != 1 && (V.shift(), O.e--, J--), it > J && Xt(O, J, u.RM, A[0] !== vt), O;
};
q.eq = function(s) {
  return this.cmp(s) === 0;
};
q.gt = function(s) {
  return this.cmp(s) > 0;
};
q.gte = function(s) {
  return this.cmp(s) > -1;
};
q.lt = function(s) {
  return this.cmp(s) < 0;
};
q.lte = function(s) {
  return this.cmp(s) < 1;
};
q.minus = q.sub = function(s) {
  var e, u, w, l, E = this, a = E.constructor, g = E.s, c = (s = new a(s)).s;
  if (g != c)
    return s.s = -c, E.plus(s);
  var p = E.c.slice(), B = E.e, U = s.c, F = s.e;
  if (!p[0] || !U[0])
    return U[0] ? s.s = -c : p[0] ? s = new a(E) : s.s = 1, s;
  if (g = B - F) {
    for ((l = g < 0) ? (g = -g, w = p) : (F = B, w = U), w.reverse(), c = g; c--; ) w.push(0);
    w.reverse();
  } else
    for (u = ((l = p.length < U.length) ? p : U).length, g = c = 0; c < u; c++)
      if (p[c] != U[c]) {
        l = p[c] < U[c];
        break;
      }
  if (l && (w = p, p = U, U = w, s.s = -s.s), (c = (u = U.length) - (e = p.length)) > 0) for (; c--; ) p[e++] = 0;
  for (c = e; u > g; ) {
    if (p[--u] < U[u]) {
      for (e = u; e && !p[--e]; ) p[e] = 9;
      --p[e], p[u] += 10;
    }
    p[u] -= U[u];
  }
  for (; p[--c] === 0; ) p.pop();
  for (; p[0] === 0; )
    p.shift(), --F;
  return p[0] || (s.s = 1, p = [F = 0]), s.c = p, s.e = F, s;
};
q.mod = function(s) {
  var e, u = this, w = u.constructor, l = u.s, E = (s = new w(s)).s;
  if (!s.c[0])
    throw Error(Ir);
  return u.s = s.s = 1, e = s.cmp(u) == 1, u.s = l, s.s = E, e ? new w(u) : (l = w.DP, E = w.RM, w.DP = w.RM = 0, u = u.div(s), w.DP = l, w.RM = E, this.minus(u.times(s)));
};
q.neg = function() {
  var s = new this.constructor(this);
  return s.s = -s.s, s;
};
q.plus = q.add = function(s) {
  var e, u, w, l = this, E = l.constructor;
  if (s = new E(s), l.s != s.s)
    return s.s = -s.s, l.minus(s);
  var a = l.e, g = l.c, c = s.e, p = s.c;
  if (!g[0] || !p[0])
    return p[0] || (g[0] ? s = new E(l) : s.s = l.s), s;
  if (g = g.slice(), e = a - c) {
    for (e > 0 ? (c = a, w = p) : (e = -e, w = g), w.reverse(); e--; ) w.push(0);
    w.reverse();
  }
  for (g.length - p.length < 0 && (w = p, p = g, g = w), e = p.length, u = 0; e; g[e] %= 10) u = (g[--e] = g[e] + p[e] + u) / 10 | 0;
  for (u && (g.unshift(u), ++c), e = g.length; g[--e] === 0; ) g.pop();
  return s.c = g, s.e = c, s;
};
q.pow = function(s) {
  var e = this, u = new e.constructor("1"), w = u, l = s < 0;
  if (s !== ~~s || s < -rr || s > rr)
    throw Error(Wt + "exponent");
  for (l && (s = -s); s & 1 && (w = w.times(e)), s >>= 1, !!s; )
    e = e.times(e);
  return l ? u.div(w) : w;
};
q.prec = function(s, e) {
  if (s !== ~~s || s < 1 || s > Ht)
    throw Error(Wt + "precision");
  return Xt(new this.constructor(this), s, e);
};
q.round = function(s, e) {
  if (s === vt) s = 0;
  else if (s !== ~~s || s < -Ht || s > Ht)
    throw Error(me);
  return Xt(new this.constructor(this), s + this.e + 1, e);
};
q.sqrt = function() {
  var s, e, u, w = this, l = w.constructor, E = w.s, a = w.e, g = new l("0.5");
  if (!w.c[0]) return new l(w);
  if (E < 0)
    throw Error(ce + "No square root");
  E = Math.sqrt(+Yt(w, !0, !0)), E === 0 || E === 1 / 0 ? (e = w.c.join(""), e.length + a & 1 || (e += "0"), E = Math.sqrt(e), a = ((a + 1) / 2 | 0) - (a < 0 || a & 1), s = new l((E == 1 / 0 ? "5e" : (E = E.toExponential()).slice(0, E.indexOf("e") + 1)) + a)) : s = new l(E + ""), a = s.e + (l.DP += 4);
  do
    u = s, s = g.times(u.plus(w.div(u)));
  while (u.c.slice(0, a).join("") !== s.c.slice(0, a).join(""));
  return Xt(s, (l.DP -= 4) + s.e + 1, l.RM);
};
q.times = q.mul = function(s) {
  var e, u = this, w = u.constructor, l = u.c, E = (s = new w(s)).c, a = l.length, g = E.length, c = u.e, p = s.e;
  if (s.s = u.s == s.s ? 1 : -1, !l[0] || !E[0])
    return s.c = [s.e = 0], s;
  for (s.e = c + p, a < g && (e = l, l = E, E = e, p = a, a = g, g = p), e = new Array(p = a + g); p--; ) e[p] = 0;
  for (c = g; c--; ) {
    for (g = 0, p = a + c; p > c; )
      g = e[p] + E[c] * l[p - c - 1] + g, e[p--] = g % 10, g = g / 10 | 0;
    e[p] = g;
  }
  for (g ? ++s.e : e.shift(), c = e.length; !e[--c]; ) e.pop();
  return s.c = e, s;
};
q.toExponential = function(s, e) {
  var u = this, w = u.c[0];
  if (s !== vt) {
    if (s !== ~~s || s < 0 || s > Ht)
      throw Error(me);
    for (u = Xt(new u.constructor(u), ++s, e); u.c.length < s; ) u.c.push(0);
  }
  return Yt(u, !0, !!w);
};
q.toFixed = function(s, e) {
  var u = this, w = u.c[0];
  if (s !== vt) {
    if (s !== ~~s || s < 0 || s > Ht)
      throw Error(me);
    for (u = Xt(new u.constructor(u), s + u.e + 1, e), s = s + u.e + 1; u.c.length < s; ) u.c.push(0);
  }
  return Yt(u, !1, !!w);
};
q.toJSON = q.toString = function() {
  var s = this, e = s.constructor;
  return Yt(s, s.e <= e.NE || s.e >= e.PE, !!s.c[0]);
};
typeof Symbol < "u" && (q[Symbol.for("nodejs.util.inspect.custom")] = q.toJSON);
q.toNumber = function() {
  var s = +Yt(this, !0, !0);
  if (this.constructor.strict === !0 && !this.eq(s.toString()))
    throw Error(ce + "Imprecise conversion");
  return s;
};
q.toPrecision = function(s, e) {
  var u = this, w = u.constructor, l = u.c[0];
  if (s !== vt) {
    if (s !== ~~s || s < 1 || s > Ht)
      throw Error(Wt + "precision");
    for (u = Xt(new w(u), s, e); u.c.length < s; ) u.c.push(0);
  }
  return Yt(u, s <= u.e || u.e <= w.NE || u.e >= w.PE, !!l);
};
q.valueOf = function() {
  var s = this, e = s.constructor;
  if (e.strict === !0)
    throw Error(ce + "valueOf disallowed");
  return Yt(s, s.e <= e.NE || s.e >= e.PE, !0);
};
var st = xr();
function Fi(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var se = {}, oe = {}, xe = {}, ir;
function qe() {
  if (ir) return xe;
  ir = 1;
  /**
   * @license
   * https://reviews.bitcoinabc.org
   * Copyright (c) 2017-2020 Emilio Almansi
   * Copyright (c) 2023 Bitcoin ABC
   * Distributed under the MIT software license, see the accompanying
   * file LICENSE or http://www.opensource.org/licenses/mit-license.php.
   */
  Object.defineProperty(xe, "__esModule", { value: !0 });
  class s extends Error {
    constructor(w) {
      super(w), this.name = "ValidationError", Object.setPrototypeOf(this, s.prototype);
    }
  }
  function e(u, w) {
    if (!u)
      throw new s(w);
  }
  return xe.default = {
    ValidationError: s,
    validate: e
  }, xe;
}
var nr;
function Ni() {
  return nr || (nr = 1, (function(s) {
    /**
     * @license
     * https://reviews.bitcoinabc.org
     * Copyright (c) 2017-2020 Emilio Almansi
     * Copyright (c) 2023-2024 Bitcoin ABC
     * Distributed under the MIT software license, see the accompanying
     * file LICENSE or http://www.opensource.org/licenses/mit-license.php.
     */
    var e = oe && oe.__importDefault || function(g) {
      return g && g.__esModule ? g : { default: g };
    };
    Object.defineProperty(s, "__esModule", { value: !0 }), s.CHARSET = void 0;
    const u = e(qe()), { validate: w } = u.default;
    s.CHARSET = "qpzry9x8gf2tvdw0s3jn54khce6mua7l";
    const l = {
      q: 0,
      p: 1,
      z: 2,
      r: 3,
      y: 4,
      9: 5,
      x: 6,
      8: 7,
      g: 8,
      f: 9,
      2: 10,
      t: 11,
      v: 12,
      d: 13,
      w: 14,
      0: 15,
      s: 16,
      3: 17,
      j: 18,
      n: 19,
      5: 20,
      4: 21,
      k: 22,
      h: 23,
      c: 24,
      e: 25,
      6: 26,
      m: 27,
      u: 28,
      a: 29,
      7: 30,
      l: 31
    };
    function E(g) {
      w(g instanceof Uint8Array, "Invalid data: " + g + ".");
      let c = "";
      for (let p = 0; p < g.length; ++p) {
        const B = g[p];
        w(0 <= B && B < 32, "Invalid value: " + B + "."), c += s.CHARSET[B];
      }
      return c;
    }
    function a(g) {
      w(typeof g == "string", "Invalid base32-encoded string: " + g + ".");
      const c = new Uint8Array(g.length);
      for (let p = 0; p < g.length; ++p) {
        const B = g[p];
        w(B in l, "Invalid value: " + B + "."), c[p] = l[B];
      }
      return c;
    }
    s.default = {
      encode: E,
      decode: a
    };
  })(oe)), oe;
}
var te = {}, sr;
function vi() {
  if (sr) return te;
  sr = 1;
  var s = te && te.__importDefault || function(l) {
    return l && l.__esModule ? l : { default: l };
  };
  Object.defineProperty(te, "__esModule", { value: !0 }), te.default = w;
  const e = s(qe()), { validate: u } = e.default;
  function w(l, E, a, g = !1) {
    const c = g ? Math.floor(l.length * E / a) : Math.ceil(l.length * E / a), p = (1 << a) - 1, B = new Uint8Array(c);
    let U = 0, F = 0, D = 0;
    for (let T = 0; T < l.length; ++T) {
      const A = l[T];
      for (u(0 <= A && A >> E === 0, "Invalid value: " + A + "."), F = F << E | A, D += E; D >= a; )
        D -= a, B[U] = F >> D & p, ++U;
    }
    return g ? u(D < E && (F << a - D & p) === 0, "Input cannot be converted to " + a + " bits without padding, but strict mode was used.") : D > 0 && (B[U] = F << a - D & p, ++U), B;
  }
  return te;
}
var or;
function _i() {
  return or || (or = 1, (function(s) {
    /**
     * @license
     * https://reviews.bitcoinabc.org
     * Copyright (c) 2017-2020 Emilio Almansi
     * Copyright (c) 2023-2024 Bitcoin ABC
     * Distributed under the MIT software license, see the accompanying
     * file LICENSE or http://www.opensource.org/licenses/mit-license.php.
     */
    var e = se && se.__importDefault || function(m) {
      return m && m.__esModule ? m : { default: m };
    };
    Object.defineProperty(s, "__esModule", { value: !0 }), s.getOutputScriptFromTypeAndHash = s.VALID_PREFIXES = void 0, s.encodeCashAddress = g, s.decodeCashAddress = c, s.uint8arrayToHexString = Y, s.getTypeAndHashFromOutputScript = et, s.encodeOutputScript = xt, s.isValidCashAddress = mt, s.getOutputScriptFromAddress = Ut;
    const u = e(Ni()), w = e(vi()), l = e(qe()), { validate: E, ValidationError: a } = l.default;
    function g(m, R, N) {
      E(typeof m == "string" && p(m), "Invalid prefix: " + m + "."), E(R === "p2pkh" || R === "p2sh", "Invalid type: " + R + "."), E(N instanceof Uint8Array || typeof N == "string", "Invalid hash: " + N + ". Must be string or Uint8Array."), typeof N == "string" && (N = G(N));
      const M = V(B(m), new Uint8Array(1)), nt = F(R) + T(N), Z = _(V(new Uint8Array([nt]), N)), tt = V(V(M, Z), new Uint8Array(8)), Q = V(Z, U(it(tt)));
      return m + ":" + u.default.encode(Q);
    }
    function c(m) {
      E(typeof m == "string" && P(m), "Invalid address: " + m + ".");
      const R = m.toLowerCase().split(":");
      let N, M;
      if (R.length === 1) {
        let gt = !1;
        for (let Bt = 0; Bt < s.VALID_PREFIXES.length; Bt += 1) {
          const _t = s.VALID_PREFIXES[Bt], H = u.default.decode(R[0]);
          if (gt = J(_t, H), gt) {
            N = _t, M = H;
            break;
          }
        }
        E(gt, `Prefixless address ${m} does not have valid checksum for any valid prefix (${s.VALID_PREFIXES.join(", ")})`);
      } else
        E(R.length === 2, "Invalid address: " + m + "."), N = R[0], M = u.default.decode(R[1]), E(J(N, M), "Invalid checksum: " + m + ".");
      const nt = O(M.subarray(0, -8)), Z = nt[0], tt = nt.subarray(1);
      E(A(Z) === tt.length * 8, "Invalid hash size: " + m + ".");
      const Q = D(Z);
      return {
        prefix: N,
        type: Q,
        hash: Y(tt)
      };
    }
    s.VALID_PREFIXES = [
      "ecash",
      "bitcoincash",
      "simpleledger",
      "etoken",
      "ectest",
      "ecregtest",
      "bchtest",
      "bchreg"
    ];
    function p(m) {
      return P(m) && !m.includes(" ");
    }
    function B(m) {
      const R = new Uint8Array(m.length);
      for (let N = 0; N < m.length; ++N)
        R[N] = m[N].charCodeAt(0) & 31;
      return R;
    }
    function U(m) {
      const R = new Uint8Array(8);
      for (let N = 0; N < 8; ++N)
        R[7 - N] = Number(m & 31n), m >>= 5n;
      return R;
    }
    function F(m) {
      switch (m) {
        case "p2pkh":
          return 0;
        case "p2sh":
          return 8;
        default:
          throw new a("Invalid type: " + m + ".");
      }
    }
    function D(m) {
      switch (m & 120) {
        case 0:
          return "p2pkh";
        case 8:
          return "p2sh";
        default:
          throw new a("Invalid address type in version byte: " + m + ".");
      }
    }
    function T(m) {
      switch (m.length * 8) {
        case 160:
          return 0;
        case 192:
          return 1;
        case 224:
          return 2;
        case 256:
          return 3;
        case 320:
          return 4;
        case 384:
          return 5;
        case 448:
          return 6;
        case 512:
          return 7;
        default:
          throw new a("Invalid hash size: " + m.length + ".");
      }
    }
    function A(m) {
      switch (m & 7) {
        case 0:
          return 160;
        case 1:
          return 192;
        case 2:
          return 224;
        case 3:
          return 256;
        case 4:
          return 320;
        case 5:
          return 384;
        case 6:
          return 448;
        case 7:
          return 512;
        default:
          throw new Error("Invalid input");
      }
    }
    function _(m) {
      return (0, w.default)(m, 8, 5);
    }
    function O(m) {
      return (0, w.default)(m, 5, 8, !0);
    }
    function V(m, R) {
      const N = new Uint8Array(m.length + R.length);
      return N.set(m), N.set(R, m.length), N;
    }
    function it(m) {
      const R = [
        BigInt("0x98f2bc8e61"),
        BigInt("0x79b76d99e2"),
        BigInt("0xf33e5fb3c4"),
        BigInt("0xae2eabe2a8"),
        BigInt("0x1e4f43e470")
      ];
      let N = 1n;
      for (let M = 0; M < m.length; M += 1) {
        const nt = BigInt(m[M]), Z = N >> 35n;
        N = (N & 0x07ffffffffn) << 5n ^ nt;
        for (let tt = 0; tt < R.length; ++tt)
          Z >> BigInt(tt) & 1n && (N ^= R[tt]);
      }
      return N ^ 1n;
    }
    function J(m, R) {
      const N = V(B(m), new Uint8Array(1)), M = V(N, R);
      return it(M) === 0n;
    }
    function P(m) {
      return m === m.toLowerCase() || m === m.toUpperCase();
    }
    function G(m) {
      const R = new Uint8Array(m.length / 2);
      for (let N = 0; N < m.length; N += 2)
        R[N / 2] = parseInt(m.slice(N, N + 2), 16);
      return R;
    }
    function Y(m) {
      let R = "";
      for (let N = 0; N < m.length; N++) {
        let M = m[N].toString(16);
        M = M.length === 1 ? "0" + M : M, R += M;
      }
      return R;
    }
    function et(m) {
      const R = "76a914", N = "88ac", M = "a914";
      let Z, tt;
      if (m.slice(0, R.length) === R && m.slice(-1 * N.length) === N)
        tt = "p2pkh", Z = m.substring(m.indexOf(R) + R.length, m.lastIndexOf(N));
      else if (m.slice(0, M.length) === M && m.slice(-2) === "87")
        tt = "p2sh", Z = m.substring(m.indexOf(M) + M.length, m.lastIndexOf("87"));
      else
        throw new a("Unsupported outputScript: " + m);
      if (![20, 24, 28, 32, 40, 48, 56, 64].includes(Z.length / 2))
        throw new a("Invalid hash size in outputScript: " + m);
      return { type: tt, hash: Z };
    }
    const wt = (m, R) => {
      E(m === "p2pkh" || m === "p2sh", "Invalid type: " + m + ".");
      let N;
      return m === "p2pkh" ? N = `76a914${R}88ac` : N = `a914${R}87`, N;
    };
    s.getOutputScriptFromTypeAndHash = wt;
    function xt(m, R = "ecash") {
      const { type: N, hash: M } = et(m);
      return g(R, N, M);
    }
    function mt(m, R = !1) {
      try {
        const { prefix: N } = c(m);
        return R ? N === R : !0;
      } catch {
        return !1;
      }
    }
    function Ut(m) {
      const { type: R, hash: N } = c(m);
      let M;
      return R === "p2pkh" ? M = `76a914${N}88ac` : M = `a914${N}87`, M;
    }
  })(se)), se;
}
var Ri = _i(), b = {}, ve = {}, cr;
function Ur() {
  return cr || (cr = 1, ve.custom = "inspect"), ve;
}
var y = {};
/*!
 * enforce.js - type enforcement for bcoin
 * Copyright (c) 2014-2017, Christopher Jeffrey (MIT License).
 * https://github.com/bcoin-org/bcoin
 */
var _e, hr;
function ee() {
  if (hr) return _e;
  hr = 1;
  function s(e, u, w) {
    if (!e) {
      const l = new TypeError(`'${u}' must be a(n) ${w}.`);
      throw Error.captureStackTrace && Error.captureStackTrace(l, s), l;
    }
  }
  return _e = s, _e;
}
/*!
 * error.js - encoding error for bcoin
 * Copyright (c) 2014-2015, Fedor Indutny (MIT License)
 * Copyright (c) 2014-2017, Christopher Jeffrey (MIT License).
 * https://github.com/bcoin-org/bcoin
 */
var Re, ur;
function he() {
  if (ur) return Re;
  ur = 1;
  class s extends Error {
    /**
     * Create an encoding error.
     * @constructor
     * @param {Number} offset
     * @param {String} reason
     */
    constructor(u, w, l) {
      super(), this.type = "EncodingError", this.name = "EncodingError", this.code = "ERR_ENCODING", this.message = `${w} (offset=${u}).`, Error.captureStackTrace && Error.captureStackTrace(this, l || s);
    }
  }
  return Re = s, Re;
}
var ar;
function Ae() {
  if (ar) return y;
  ar = 1;
  const s = ee(), e = he(), u = 1 / 4294967296, { MAX_SAFE_INTEGER: w } = Number, l = new Float32Array(1), E = new Uint8Array(l.buffer), a = new Float64Array(1), g = new Uint8Array(a.buffer);
  l[0] = -1;
  const c = E[3] === 0, p = typeof BigInt == "function" ? BigInt : (function(n) {
    return 0;
  }), B = (p(1) << p(56)) - p(1), U = (p(1) << p(64)) - p(1), F = (p(1) << p(128)) - p(1), D = (p(1) << p(256)) - p(1);
  function T(n, r, h) {
    switch (h) {
      case 8:
        return it(n, r);
      case 7:
        return J(n, r);
      case 6:
        return P(n, r);
      case 5:
        return G(n, r);
      case 4:
        return Y(n, r);
      case 3:
        return et(n, r);
      case 2:
        return wt(n, r);
      case 1:
        return xt(n, r);
      default:
        throw new e(r, "Invalid read length");
    }
  }
  function A(n, r) {
    const h = _(n, r + 16), S = _(n, r);
    return h << BigInt(128) | S;
  }
  function _(n, r) {
    const h = O(n, r + 8), S = O(n, r);
    return h << BigInt(64) | S;
  }
  function O(n, r) {
    const h = Y(n, r + 4), S = Y(n, r);
    return BigInt(h) << BigInt(32) | BigInt(S);
  }
  function V(n, r) {
    const h = et(n, r + 4), S = Y(n, r);
    return BigInt(h) << BigInt(32) | BigInt(S);
  }
  function it(n, r) {
    const h = Y(n, r + 4), S = Y(n, r);
    return pt((h & 4292870144) === 0, r, "Number exceeds 2^53-1"), h * 4294967296 + S;
  }
  function J(n, r) {
    const h = et(n, r + 4), S = Y(n, r);
    return pt((h & 4292870144) === 0, r, "Number exceeds 2^53-1"), h * 4294967296 + S;
  }
  function P(n, r) {
    return n[r++] + n[r++] * 256 + n[r++] * 65536 + n[r++] * 16777216 + n[r++] * 4294967296 + n[r] * 1099511627776;
  }
  function G(n, r) {
    return n[r++] + n[r++] * 256 + n[r++] * 65536 + n[r++] * 16777216 + n[r] * 4294967296;
  }
  function Y(n, r) {
    return n[r++] + n[r++] * 256 + n[r++] * 65536 + n[r] * 16777216;
  }
  function et(n, r) {
    return n[r++] + n[r++] * 256 + n[r] * 65536;
  }
  function wt(n, r) {
    return n[r++] + n[r] * 256;
  }
  function xt(n, r) {
    return n[r];
  }
  function mt(n, r, h) {
    switch (h) {
      case 8:
        return M(n, r);
      case 7:
        return nt(n, r);
      case 6:
        return Z(n, r);
      case 5:
        return tt(n, r);
      case 4:
        return Q(n, r);
      case 3:
        return gt(n, r);
      case 2:
        return Bt(n, r);
      case 1:
        return xt(n, r);
      default:
        throw new e(r, "Invalid read length");
    }
  }
  function Ut(n, r) {
    const h = m(n, r), S = m(n, r + 16);
    return h << BigInt(128) | S;
  }
  function m(n, r) {
    const h = R(n, r), S = R(n, r + 8);
    return h << BigInt(64) | S;
  }
  function R(n, r) {
    const h = Q(n, r), S = Q(n, r + 4);
    return BigInt(h) << BigInt(32) | BigInt(S);
  }
  function N(n, r) {
    const h = gt(n, r), S = Q(n, r + 3);
    return BigInt(h) << BigInt(32) | BigInt(S);
  }
  function M(n, r) {
    const h = Q(n, r), S = Q(n, r + 4);
    return pt((h & 4292870144) === 0, r, "Number exceeds 2^53-1"), h * 4294967296 + S;
  }
  function nt(n, r) {
    const h = gt(n, r), S = Q(n, r + 3);
    return pt((h & 4292870144) === 0, r, "Number exceeds 2^53-1"), h * 4294967296 + S;
  }
  function Z(n, r) {
    return n[r++] * 1099511627776 + n[r++] * 4294967296 + n[r++] * 16777216 + n[r++] * 65536 + n[r++] * 256 + n[r];
  }
  function tt(n, r) {
    return n[r++] * 4294967296 + n[r++] * 16777216 + n[r++] * 65536 + n[r++] * 256 + n[r];
  }
  function Q(n, r) {
    return n[r++] * 16777216 + n[r++] * 65536 + n[r++] * 256 + n[r];
  }
  function gt(n, r) {
    return n[r++] * 65536 + n[r++] * 256 + n[r];
  }
  function Bt(n, r) {
    return n[r++] * 256 + n[r];
  }
  function _t(n, r, h) {
    switch (h) {
      case 8:
        return Tt(n, r);
      case 7:
        return Ct(n, r);
      case 6:
        return Ot(n, r);
      case 5:
        return Vt(n, r);
      case 4:
        return At(n, r);
      case 3:
        return dt(n, r);
      case 2:
        return Rt(n, r);
      case 1:
        return Dt(n, r);
      default:
        throw new e(r, "Invalid read length");
    }
  }
  function H(n, r) {
    const h = At(n, r + 4), S = Y(n, r);
    return BigInt(h) << BigInt(32) | BigInt(S);
  }
  function rt(n, r) {
    const h = dt(n, r + 4), S = Y(n, r);
    return BigInt(h) << BigInt(32) | BigInt(S);
  }
  function Tt(n, r) {
    const h = At(n, r + 4), S = Y(n, r);
    return pt(Ee(h, S), "Number exceeds 2^53-1"), h * 4294967296 + S;
  }
  function Ct(n, r) {
    const h = dt(n, r + 4), S = Y(n, r);
    return pt(Ee(h, S), "Number exceeds 2^53-1"), h * 4294967296 + S;
  }
  function Ot(n, r) {
    const h = n[r + 4] + n[r + 5] * 256;
    return n[r++] + n[r++] * 256 + n[r++] * 65536 + n[r] * 16777216 + (h | (h & 32768) * 131070) * 4294967296;
  }
  function Vt(n, r) {
    return n[r++] + n[r++] * 256 + n[r++] * 65536 + n[r++] * 16777216 + (n[r] | (n[r] & 128) * 33554430) * 4294967296;
  }
  function At(n, r) {
    return n[r++] + n[r++] * 256 + n[r++] * 65536 + (n[r] << 24);
  }
  function dt(n, r) {
    const h = n[r++] + n[r++] * 256 + n[r] * 65536;
    return h | (h & 8388608) * 510;
  }
  function Rt(n, r) {
    const h = n[r++] + n[r] * 256;
    return h | (h & 32768) * 131070;
  }
  function Dt(n, r) {
    const h = n[r];
    return h | (h & 128) * 33554430;
  }
  function Jt(n, r, h) {
    switch (h) {
      case 8:
        return kt(n, r);
      case 7:
        return $t(n, r);
      case 6:
        return qt(n, r);
      case 5:
        return Lt(n, r);
      case 4:
        return Et(n, r);
      case 3:
        return C(n, r);
      case 2:
        return ct(n, r);
      case 1:
        return Dt(n, r);
      default:
        throw new e(r, "Invalid read length");
    }
  }
  function zt(n, r) {
    const h = Et(n, r), S = Q(n, r + 4);
    return BigInt(h) << BigInt(32) | BigInt(S);
  }
  function yt(n, r) {
    const h = C(n, r), S = Q(n, r + 3);
    return BigInt(h) << BigInt(32) | BigInt(S);
  }
  function kt(n, r) {
    const h = Et(n, r), S = Q(n, r + 4);
    return pt(Ee(h, S), "Number exceeds 2^53-1"), h * 4294967296 + S;
  }
  function $t(n, r) {
    const h = C(n, r), S = Q(n, r + 3);
    return pt(Ee(h, S), "Number exceeds 2^53-1"), h * 4294967296 + S;
  }
  function qt(n, r) {
    const h = n[r++] * 256 + n[r++];
    return (h | (h & 32768) * 131070) * 4294967296 + n[r++] * 16777216 + n[r++] * 65536 + n[r++] * 256 + n[r];
  }
  function Lt(n, r) {
    const h = n[r++];
    return (h | (h & 128) * 33554430) * 4294967296 + n[r++] * 16777216 + n[r++] * 65536 + n[r++] * 256 + n[r];
  }
  function Et(n, r) {
    return (n[r++] << 24) + n[r++] * 65536 + n[r++] * 256 + n[r];
  }
  function C(n, r) {
    const h = n[r++] * 65536 + n[r++] * 256 + n[r];
    return h | (h & 8388608) * 510;
  }
  function ct(n, r) {
    const h = n[r++] * 256 + n[r];
    return h | (h & 32768) * 131070;
  }
  function Ft(n, r) {
    return E[3] = n[r++], E[2] = n[r++], E[1] = n[r++], E[0] = n[r], l[0];
  }
  function ut(n, r) {
    return E[0] = n[r++], E[1] = n[r++], E[2] = n[r++], E[3] = n[r], l[0];
  }
  function Mt(n, r) {
    return g[7] = n[r++], g[6] = n[r++], g[5] = n[r++], g[4] = n[r++], g[3] = n[r++], g[2] = n[r++], g[1] = n[r++], g[0] = n[r], a[0];
  }
  function Zt(n, r) {
    return g[0] = n[r++], g[1] = n[r++], g[2] = n[r++], g[3] = n[r++], g[4] = n[r++], g[5] = n[r++], g[6] = n[r++], g[7] = n[r], a[0];
  }
  const ht = c ? Ft : ut, d = c ? ut : Ft, o = c ? Mt : Zt, t = c ? Zt : Mt;
  function i(n, r, h, S) {
    switch (S) {
      case 8:
        return L(n, r, h);
      case 7:
        return W(n, r, h);
      case 6:
        return j(n, r, h);
      case 5:
        return X(n, r, h);
      case 4:
        return z(n, r, h);
      case 3:
        return re(n, r, h);
      case 2:
        return ie(n, r, h);
      case 1:
        return Kt(n, r, h);
      default:
        throw new e(h, "Invalid write length");
    }
  }
  function f(n, r, h) {
    s(typeof r == "bigint", "num", "bigint"), r &= D;
    const S = r >> BigInt(128), $ = r & F;
    return h = I(n, $, h), h = I(n, S, h), h;
  }
  function I(n, r, h) {
    s(typeof r == "bigint", "num", "bigint"), r &= F;
    const S = r >> BigInt(64), $ = r & U;
    return h = x(n, $, h), h = x(n, S, h), h;
  }
  function x(n, r, h) {
    s(typeof r == "bigint", "num", "bigint"), r &= U;
    const S = Number(r >> BigInt(32)), $ = Number(r & BigInt(4294967295));
    return h = z(n, $, h), h = z(n, S, h), h;
  }
  function k(n, r, h) {
    s(typeof r == "bigint", "num", "bigint"), r &= B;
    const S = Number(r >> BigInt(32)), $ = Number(r & BigInt(4294967295));
    return h = z(n, $, h), h = re(n, S, h), h;
  }
  function L(n, r, h) {
    return s(Number.isSafeInteger(r), "num", "integer"), Qe(n, r, h, !1);
  }
  function W(n, r, h) {
    return s(Number.isSafeInteger(r), "num", "integer"), tr(n, r, h, !1);
  }
  function j(n, r, h) {
    s(Number.isSafeInteger(r), "num", "integer");
    const S = r * u | 0;
    return n[h++] = r, r >>>= 8, n[h++] = r, r >>>= 8, n[h++] = r, r >>>= 8, n[h++] = r, n[h++] = S, n[h++] = S >>> 8, h;
  }
  function X(n, r, h) {
    s(Number.isSafeInteger(r), "num", "integer");
    const S = r * u | 0;
    return n[h++] = r, r >>>= 8, n[h++] = r, r >>>= 8, n[h++] = r, r >>>= 8, n[h++] = r, n[h++] = S, h;
  }
  function z(n, r, h) {
    return s(Number.isSafeInteger(r), "num", "integer"), n[h++] = r, r >>>= 8, n[h++] = r, r >>>= 8, n[h++] = r, r >>>= 8, n[h++] = r, h;
  }
  function re(n, r, h) {
    return s(Number.isSafeInteger(r), "num", "integer"), n[h++] = r, r >>>= 8, n[h++] = r, r >>>= 8, n[h++] = r, h;
  }
  function ie(n, r, h) {
    return s(Number.isSafeInteger(r), "num", "integer"), n[h++] = r, n[h++] = r >>> 8, h;
  }
  function Kt(n, r, h) {
    return s(Number.isSafeInteger(r), "num", "integer"), n[h] = r, h + 1;
  }
  function Ar(n, r, h, S) {
    switch (S) {
      case 8:
        return ae(n, r, h);
      case 7:
        return fe(n, r, h);
      case 6:
        return le(n, r, h);
      case 5:
        return we(n, r, h);
      case 4:
        return Gt(n, r, h);
      case 3:
        return ne(n, r, h);
      case 2:
        return Be(n, r, h);
      case 1:
        return Kt(n, r, h);
      default:
        throw new e(h, "Invalid write length");
    }
  }
  function Fr(n, r, h) {
    s(typeof r == "bigint", "num", "bigint"), r &= D;
    const S = r >> BigInt(128), $ = r & F;
    return h = Fe(n, S, h), h = Fe(n, $, h), h;
  }
  function Fe(n, r, h) {
    s(typeof r == "bigint", "num", "bigint"), r &= F;
    const S = r >> BigInt(64), $ = r & U;
    return h = ue(n, S, h), h = ue(n, $, h), h;
  }
  function ue(n, r, h) {
    s(typeof r == "bigint", "num", "bigint"), r &= U;
    const S = Number(r >> BigInt(32)), $ = Number(r & BigInt(4294967295));
    return h = Gt(n, S, h), h = Gt(n, $, h), h;
  }
  function je(n, r, h) {
    s(typeof r == "bigint", "num", "bigint"), r &= B;
    const S = Number(r >> BigInt(32)), $ = Number(r & BigInt(4294967295));
    return h = ne(n, S, h), h = Gt(n, $, h), h;
  }
  function ae(n, r, h) {
    return s(Number.isSafeInteger(r), "num", "integer"), Qe(n, r, h, !0);
  }
  function fe(n, r, h) {
    return s(Number.isSafeInteger(r), "num", "integer"), tr(n, r, h, !0);
  }
  function le(n, r, h) {
    s(Number.isSafeInteger(r), "num", "integer");
    const S = r * u | 0;
    return n[h++] = S >>> 8, n[h++] = S, n[h + 3] = r, r >>>= 8, n[h + 2] = r, r >>>= 8, n[h + 1] = r, r >>>= 8, n[h] = r, h + 4;
  }
  function we(n, r, h) {
    s(Number.isSafeInteger(r), "num", "integer");
    const S = r * u | 0;
    return n[h++] = S, n[h + 3] = r, r >>>= 8, n[h + 2] = r, r >>>= 8, n[h + 1] = r, r >>>= 8, n[h] = r, h + 4;
  }
  function Gt(n, r, h) {
    return s(Number.isSafeInteger(r), "num", "integer"), n[h + 3] = r, r >>>= 8, n[h + 2] = r, r >>>= 8, n[h + 1] = r, r >>>= 8, n[h] = r, h + 4;
  }
  function ne(n, r, h) {
    return s(Number.isSafeInteger(r), "num", "integer"), n[h + 2] = r, r >>>= 8, n[h + 1] = r, r >>>= 8, n[h] = r, h + 3;
  }
  function Be(n, r, h) {
    return s(Number.isSafeInteger(r), "num", "integer"), n[h++] = r >>> 8, n[h++] = r, h;
  }
  function Nr(n, r, h, S) {
    switch (S) {
      case 8:
        return L(n, r, h);
      case 7:
        return W(n, r, h);
      case 6:
        return j(n, r, h);
      case 5:
        return X(n, r, h);
      case 4:
        return re(n, r, h);
      case 3:
        return z(n, r, h);
      case 2:
        return ie(n, r, h);
      case 1:
        return Kt(n, r, h);
      default:
        throw new e(h, "Invalid write length");
    }
  }
  function vr(n, r, h) {
    return x(n, r, h);
  }
  function _r(n, r, h) {
    return k(n, r, h);
  }
  function Rr(n, r, h) {
    return L(n, r, h);
  }
  function Dr(n, r, h) {
    return W(n, r, h);
  }
  function Tr(n, r, h) {
    return j(n, r, h);
  }
  function Cr(n, r, h) {
    return X(n, r, h);
  }
  function de(n, r, h) {
    return z(n, r, h);
  }
  function He(n, r, h) {
    return re(n, r, h);
  }
  function Or(n, r, h) {
    return ie(n, r, h);
  }
  function Vr(n, r, h) {
    return Kt(n, r, h);
  }
  function Lr(n, r, h, S) {
    switch (S) {
      case 8:
        return ae(n, r, h);
      case 7:
        return fe(n, r, h);
      case 6:
        return le(n, r, h);
      case 5:
        return we(n, r, h);
      case 4:
        return Gt(n, r, h);
      case 3:
        return ne(n, r, h);
      case 2:
        return Be(n, r, h);
      case 1:
        return Kt(n, r, h);
      default:
        throw new e(h, "Invalid write length");
    }
  }
  function Mr(n, r, h) {
    return ue(n, r, h);
  }
  function Pr(n, r, h) {
    return je(n, r, h);
  }
  function zr(n, r, h) {
    return ae(n, r, h);
  }
  function $r(n, r, h) {
    return fe(n, r, h);
  }
  function qr(n, r, h) {
    return le(n, r, h);
  }
  function Gr(n, r, h) {
    return we(n, r, h);
  }
  function pe(n, r, h) {
    return Gt(n, r, h);
  }
  function We(n, r, h) {
    return ne(n, r, h);
  }
  function jr(n, r, h) {
    return Be(n, r, h);
  }
  function Xe(n, r, h) {
    return s(Ie(r), "num", "number"), a[0] = r, n[h++] = g[0], n[h++] = g[1], n[h++] = g[2], n[h++] = g[3], n[h++] = g[4], n[h++] = g[5], n[h++] = g[6], n[h++] = g[7], h;
  }
  function Ye(n, r, h) {
    return s(Ie(r), "num", "number"), a[0] = r, n[h++] = g[7], n[h++] = g[6], n[h++] = g[5], n[h++] = g[4], n[h++] = g[3], n[h++] = g[2], n[h++] = g[1], n[h++] = g[0], h;
  }
  function Je(n, r, h) {
    return s(Ie(r), "num", "number"), l[0] = r, n[h++] = E[0], n[h++] = E[1], n[h++] = E[2], n[h++] = E[3], h;
  }
  function Ze(n, r, h) {
    return s(Ie(r), "num", "number"), l[0] = r, n[h++] = E[3], n[h++] = E[2], n[h++] = E[1], n[h++] = E[0], h;
  }
  const Hr = c ? Ze : Je, Wr = c ? Je : Ze, Xr = c ? Ye : Xe, Yr = c ? Xe : Ye;
  function Jr(n, r) {
    let h, S;
    switch (jt(r < n.length, r), n[r]) {
      case 255:
        S = 9, jt(r + S <= n.length, r), h = it(n, r + 1), pt(h > 4294967295, r, "Non-canonical varint");
        break;
      case 254:
        S = 5, jt(r + S <= n.length, r), h = Y(n, r + 1), pt(h > 65535, r, "Non-canonical varint");
        break;
      case 253:
        S = 3, jt(r + S <= n.length, r), h = wt(n, r + 1), pt(h >= 253, r, "Non-canonical varint");
        break;
      default:
        S = 1, h = n[r];
        break;
    }
    return new er(S, h);
  }
  function Zr(n, r, h) {
    return s(Number.isSafeInteger(r), "num", "integer"), r < 253 ? (n[h++] = r, h) : r <= 65535 ? (n[h++] = 253, ie(n, r, h)) : r <= 4294967295 ? (n[h++] = 254, z(n, r, h)) : (n[h++] = 255, L(n, r, h));
  }
  function ge(n) {
    return s(Number.isSafeInteger(n), "num", "integer"), n < 253 ? 1 : n <= 65535 ? 3 : n <= 4294967295 ? 5 : 9;
  }
  function Kr(n, r) {
    let h = 0, S = 0;
    for (; ; ) {
      jt(r < n.length, r);
      const $ = n[r++];
      if (S += 1, pt(h <= 70368744177663 - ($ & 127), r, "Number exceeds 2^53-1"), h = h * 128 + ($ & 127), ($ & 128) === 0)
        break;
      pt(h !== w, r, "Number exceeds 2^53-1"), h += 1;
    }
    return new er(S, h);
  }
  function Qr(n, r, h) {
    s(Number.isSafeInteger(r), "num", "integer");
    const S = [];
    let $ = 0;
    for (; S[$] = r & 127 | ($ ? 128 : 0), !(r <= 127); )
      r = (r - r % 128) / 128 - 1, $ += 1;
    jt(h + $ + 1 <= n.length, h);
    do
      n[h++] = S[$];
    while ($--);
    return h;
  }
  function ti(n) {
    s(Number.isSafeInteger(n), "num", "integer");
    let r = 0;
    for (; r += 1, !(n <= 127); )
      n = (n - n % 128) / 128 - 1;
    return r;
  }
  function ei(n, r, h) {
    if (s(v.isBuffer(n), "data", "buffer"), s(r >>> 0 === r, "off", "integer"), s(h >>> 0 === h, "size", "integer"), r + h > n.length)
      throw new e(r, "Out of bounds read");
    return n.slice(r, r + h);
  }
  function ri(n, r, h) {
    if (s(v.isBuffer(n), "data", "buffer"), s(r >>> 0 === r, "off", "integer"), s(h >>> 0 === h, "size", "integer"), r + h > n.length)
      throw new e(r, "Out of bounds read");
    const S = v.allocUnsafeSlow(h);
    return n.copy(S, 0, r, r + h), S;
  }
  function ii(n, r, h) {
    if (s(v.isBuffer(n), "data", "buffer"), s(v.isBuffer(r), "value", "buffer"), s(h >>> 0 === h, "off", "integer"), h + r.length > n.length)
      throw new e(h, "Out of bounds write");
    return r.copy(n, h, 0, r.length);
  }
  function ni(n, r, h, S) {
    if (S == null && (S = "binary"), s(v.isBuffer(n), "data", "buffer"), s(r >>> 0 === r, "off", "integer"), s(h >>> 0 === h, "size", "integer"), s(typeof S == "string", "enc", "string"), r + h > n.length)
      throw new e(r, "Out of bounds read");
    return n.toString(S, r, r + h);
  }
  function si(n, r, h, S) {
    if (S == null && (S = "binary"), s(v.isBuffer(n), "data", "buffer"), s(typeof r == "string", "str", "string"), s(h >>> 0 === h, "off", "integer"), s(typeof S == "string", "enc", "string"), r.length === 0)
      return 0;
    const $ = v.byteLength(r, S);
    if (h + $ > n.length)
      throw new e(h, "Out of bounds write");
    return n.write(r, h, S);
  }
  function Ke(n, r) {
    s(v.isBuffer(n), "data", "buffer");
    const h = v.allocUnsafeSlow(r);
    return n.copy(h, 0), h;
  }
  function oi(n) {
    return s(v.isBuffer(n), "data", "buffer"), Ke(n, n.length);
  }
  function ci(n, r) {
    s(v.isBuffer(n), "a", "buffer"), s(v.isBuffer(r), "b", "buffer");
    const h = n.length + r.length, S = v.allocUnsafeSlow(h);
    return n.copy(S, 0), r.copy(S, n.length), S;
  }
  function hi(n) {
    return s(v.isBuffer(n), "data", "buffer"), ge(n.length) + n.length;
  }
  function ui(n) {
    return ge(n) + n;
  }
  function ai(n, r) {
    if (r == null && (r = "binary"), s(typeof n == "string", "str", "string"), s(typeof r == "string", "enc", "string"), n.length === 0)
      return 1;
    const h = v.byteLength(n, r);
    return ge(h) + h;
  }
  function Ee(n, r) {
    return n < 0 && (n = ~n, r === 0 && (n += 1)), (n & 4292870144) === 0;
  }
  function Qe(n, r, h, S) {
    let $ = !1;
    r < 0 && (r = -r, $ = !0);
    let It = r * u | 0, St = r | 0;
    return $ && (St === 0 ? It = ~It + 1 | 0 : (It = ~It, St = ~St + 1)), S ? (h = pe(n, It, h), h = pe(n, St, h)) : (h = de(n, St, h), h = de(n, It, h)), h;
  }
  function tr(n, r, h, S) {
    let $ = !1;
    r < 0 && (r = -r, $ = !0);
    let It = r * u | 0, St = r | 0;
    return $ && (St === 0 ? It = ~It + 1 | 0 : (It = ~It, St = ~St + 1)), S ? (h = We(n, It, h), h = pe(n, St, h)) : (h = de(n, St, h), h = He(n, It, h)), h;
  }
  class er {
    constructor(r, h) {
      this.size = r, this.value = h;
    }
  }
  function Ie(n) {
    return typeof n == "number" && isFinite(n);
  }
  function jt(n, r) {
    if (!n)
      throw new e(r, "Out of bounds read", jt);
  }
  function pt(n, r, h) {
    if (!n)
      throw new e(r, h, pt);
  }
  function fi() {
    throw new Error("BigInt not supported.");
  }
  function K(n) {
    return typeof BigInt == "function" ? n : fi;
  }
  return y.readU = T, y.readBigU256 = K(A), y.readBigU128 = K(_), y.readBigU64 = K(O), y.readBigU56 = K(V), y.readU64 = it, y.readU56 = J, y.readU48 = P, y.readU40 = G, y.readU32 = Y, y.readU24 = et, y.readU16 = wt, y.readU8 = xt, y.readUBE = mt, y.readBigU256BE = K(Ut), y.readBigU128BE = K(m), y.readBigU64BE = K(R), y.readBigU56BE = K(N), y.readU64BE = M, y.readU56BE = nt, y.readU48BE = Z, y.readU40BE = tt, y.readU32BE = Q, y.readU24BE = gt, y.readU16BE = Bt, y.readI = _t, y.readBigI64 = K(H), y.readBigI56 = K(rt), y.readI64 = Tt, y.readI56 = Ct, y.readI48 = Ot, y.readI40 = Vt, y.readI32 = At, y.readI24 = dt, y.readI16 = Rt, y.readI8 = Dt, y.readIBE = Jt, y.readBigI64BE = K(zt), y.readBigI56BE = K(yt), y.readI64BE = kt, y.readI56BE = $t, y.readI48BE = qt, y.readI40BE = Lt, y.readI32BE = Et, y.readI24BE = C, y.readI16BE = ct, y.readFloat = ht, y.readFloatBE = d, y.readDouble = o, y.readDoubleBE = t, y.writeU = i, y.writeBigU256 = K(f), y.writeBigU128 = K(I), y.writeBigU64 = K(x), y.writeBigU56 = K(k), y.writeU64 = L, y.writeU56 = W, y.writeU48 = j, y.writeU40 = X, y.writeU32 = z, y.writeU24 = re, y.writeU16 = ie, y.writeU8 = Kt, y.writeUBE = Ar, y.writeBigU256BE = K(Fr), y.writeBigU128BE = K(Fe), y.writeBigU64BE = K(ue), y.writeBigU56BE = K(je), y.writeU64BE = ae, y.writeU56BE = fe, y.writeU48BE = le, y.writeU40BE = we, y.writeU32BE = Gt, y.writeU24BE = ne, y.writeU16BE = Be, y.writeI = Nr, y.writeBigI64 = K(vr), y.writeBigI56 = K(_r), y.writeI64 = Rr, y.writeI56 = Dr, y.writeI48 = Tr, y.writeI40 = Cr, y.writeI32 = de, y.writeI24 = He, y.writeI16 = Or, y.writeI8 = Vr, y.writeIBE = Lr, y.writeBigI64BE = K(Mr), y.writeBigI56BE = K(Pr), y.writeI64BE = zr, y.writeI56BE = $r, y.writeI48BE = qr, y.writeI40BE = Gr, y.writeI32BE = pe, y.writeI24BE = We, y.writeI16BE = jr, y.writeFloat = Hr, y.writeFloatBE = Wr, y.writeDouble = Xr, y.writeDoubleBE = Yr, y.readVarint = Jr, y.writeVarint = Zr, y.sizeVarint = ge, y.readVarint2 = Kr, y.writeVarint2 = Qr, y.sizeVarint2 = ti, y.sliceBytes = ei, y.readBytes = ri, y.writeBytes = ii, y.readString = ni, y.writeString = si, y.realloc = Ke, y.copy = oi, y.concat = ci, y.sizeVarBytes = hi, y.sizeVarlen = ui, y.sizeVarString = ai, y;
}
var De, fr;
function br() {
  if (fr) return De;
  fr = 1;
  const s = ee(), e = Ae(), u = he(), w = v.alloc(0);
  class l {
    /** @type {Buffer} */
    // data; // TODO: Figure out what to do here.
    /**
     * Create a buffer reader.
     * @constructor
     * @param {Buffer} data
     * @param {Boolean?} zeroCopy - Do not reallocate buffers when
     * slicing. Note that this can lead to memory leaks if not used
     * carefully.
     */
    constructor(a, g = !1) {
      s(v.isBuffer(a), "data", "buffer"), s(typeof g == "boolean", "zeroCopy", "boolean"), this.data = a, this.offset = 0, this.zeroCopy = g, this.stack = [];
    }
    /**
     * Assertion.
     * @param {Number} size
     */
    check(a) {
      if (this.offset + a > this.data.length)
        throw new u(this.offset, "Out of bounds read", this.check);
    }
    /**
     * Get total size of passed-in Buffer.
     * @returns {Number}
     */
    getSize() {
      return this.data.length;
    }
    /**
     * Calculate number of bytes left to read.
     * @returns {Number}
     */
    left() {
      return this.check(0), this.data.length - this.offset;
    }
    /**
     * Seek to a position to read from by offset.
     * @param {Number} off - Offset (positive or negative).
     */
    seek(a) {
      if (s(Number.isSafeInteger(a), "off", "integer"), this.offset + a < 0)
        throw new u(this.offset, "Out of bounds read");
      return this.check(a), this.offset += a, this;
    }
    /**
     * Mark the current starting position.
     */
    start() {
      return this.stack.push(this.offset), this.offset;
    }
    /**
     * Stop reading. Pop the start position off the stack
     * and calculate the size of the data read.
     * @returns {Number} Size.
     * @throws on empty stack.
     */
    end() {
      if (this.stack.length === 0)
        throw new Error("Cannot end without a stack item.");
      const a = this.stack.pop();
      return this.offset - a;
    }
    /**
     * Stop reading. Pop the start position off the stack
     * and return the data read.
     * @param {Boolean} [zeroCopy=false] Do a fast buffer
     * slice instead of allocating a new buffer (warning:
     * may cause memory leaks if not used with care).
     * @returns {Buffer} Data read.
     * @throws on empty stack.
     */
    endData(a = !1) {
      if (s(typeof a == "boolean", "zeroCopy", "boolean"), this.stack.length === 0)
        throw new Error("Cannot end without a stack item.");
      const g = this.stack.pop(), c = this.offset, p = c - g, B = this.data;
      if (p === B.length)
        return B;
      if (this.zeroCopy || a)
        return B.slice(g, c);
      const U = v.allocUnsafeSlow(p);
      return B.copy(U, 0, g, c), U;
    }
    /**
     * Destroy the reader. Remove references to the data.
     */
    destroy() {
      return this.data = w, this.offset = 0, this.stack.length = 0, this;
    }
    /**
     * Read uint8.
     * @returns {Number}
     */
    readU8() {
      this.check(1);
      const a = this.data[this.offset];
      return this.offset += 1, a;
    }
    /**
     * Read uint16le.
     * @returns {Number}
     */
    readU16() {
      this.check(2);
      const a = e.readU16(this.data, this.offset);
      return this.offset += 2, a;
    }
    /**
     * Read uint16be.
     * @returns {Number}
     */
    readU16BE() {
      this.check(2);
      const a = e.readU16BE(this.data, this.offset);
      return this.offset += 2, a;
    }
    /**
     * Read uint24le.
     * @returns {Number}
     */
    readU24() {
      this.check(3);
      const a = e.readU24(this.data, this.offset);
      return this.offset += 3, a;
    }
    /**
     * Read uint24be.
     * @returns {Number}
     */
    readU24BE() {
      this.check(3);
      const a = e.readU24BE(this.data, this.offset);
      return this.offset += 3, a;
    }
    /**
     * Read uint32le.
     * @returns {Number}
     */
    readU32() {
      this.check(4);
      const a = e.readU32(this.data, this.offset);
      return this.offset += 4, a;
    }
    /**
     * Read uint32be.
     * @returns {Number}
     */
    readU32BE() {
      this.check(4);
      const a = e.readU32BE(this.data, this.offset);
      return this.offset += 4, a;
    }
    /**
     * Read uint40le.
     * @returns {Number}
     */
    readU40() {
      this.check(5);
      const a = e.readU40(this.data, this.offset);
      return this.offset += 5, a;
    }
    /**
     * Read uint40be.
     * @returns {Number}
     */
    readU40BE() {
      this.check(5);
      const a = e.readU40BE(this.data, this.offset);
      return this.offset += 5, a;
    }
    /**
     * Read uint48le.
     * @returns {Number}
     */
    readU48() {
      this.check(6);
      const a = e.readU48(this.data, this.offset);
      return this.offset += 6, a;
    }
    /**
     * Read uint48be.
     * @returns {Number}
     */
    readU48BE() {
      this.check(6);
      const a = e.readU48BE(this.data, this.offset);
      return this.offset += 6, a;
    }
    /**
     * Read uint56le.
     * @returns {Number}
     */
    readU56() {
      this.check(7);
      const a = e.readU56(this.data, this.offset);
      return this.offset += 7, a;
    }
    /**
     * Read uint56be.
     * @returns {Number}
     */
    readU56BE() {
      this.check(7);
      const a = e.readU56BE(this.data, this.offset);
      return this.offset += 7, a;
    }
    /**
     * Read uint56le.
     * @returns {BigInt}
     */
    readBigU56() {
      this.check(7);
      const a = e.readBigU56(this.data, this.offset);
      return this.offset += 7, a;
    }
    /**
     * Read uint56be.
     * @returns {BigInt}
     */
    readBigU56BE() {
      this.check(7);
      const a = e.readBigU56BE(this.data, this.offset);
      return this.offset += 7, a;
    }
    /**
     * Read uint64le as a js number.
     * @returns {Number}
     * @throws on num > MAX_SAFE_INTEGER
     */
    readU64() {
      this.check(8);
      const a = e.readU64(this.data, this.offset);
      return this.offset += 8, a;
    }
    /**
     * Read uint64be as a js number.
     * @returns {Number}
     * @throws on num > MAX_SAFE_INTEGER
     */
    readU64BE() {
      this.check(8);
      const a = e.readU64BE(this.data, this.offset);
      return this.offset += 8, a;
    }
    /**
     * Read uint64le as a BigInt.
     * @returns {BigInt}
     */
    readBigU64() {
      this.check(8);
      const a = e.readBigU64(this.data, this.offset);
      return this.offset += 8, a;
    }
    /**
     * Read uint64be as a BigInt.
     * @returns {BigInt}
     */
    readBigU64BE() {
      this.check(8);
      const a = e.readBigU64BE(this.data, this.offset);
      return this.offset += 8, a;
    }
    /**
     * Read uint128le as a BigInt.
     * @returns {BigInt}
     */
    readBigU128() {
      this.check(16);
      const a = e.readBigU128(this.data, this.offset);
      return this.offset += 16, a;
    }
    /**
     * Read uint128be as a BigInt.
     * @returns {BigInt}
     */
    readBigU128BE() {
      this.check(16);
      const a = e.readBigU128BE(this.data, this.offset);
      return this.offset += 16, a;
    }
    /**
     * Read uint256le as a BigInt.
     * @returns {BigInt}
     */
    readBigU256() {
      this.check(32);
      const a = e.readBigU256(this.data, this.offset);
      return this.offset += 32, a;
    }
    /**
     * Read uint256be as a BigInt.
     * @returns {BigInt}
     */
    readBigU256BE() {
      this.check(32);
      const a = e.readBigU256BE(this.data, this.offset);
      return this.offset += 32, a;
    }
    /**
     * Read int8.
     * @returns {Number}
     */
    readI8() {
      this.check(1);
      const a = e.readI8(this.data, this.offset);
      return this.offset += 1, a;
    }
    /**
     * Read int16le.
     * @returns {Number}
     */
    readI16() {
      this.check(2);
      const a = e.readI16(this.data, this.offset);
      return this.offset += 2, a;
    }
    /**
     * Read int16be.
     * @returns {Number}
     */
    readI16BE() {
      this.check(2);
      const a = e.readI16BE(this.data, this.offset);
      return this.offset += 2, a;
    }
    /**
     * Read int24le.
     * @returns {Number}
     */
    readI24() {
      this.check(3);
      const a = e.readI24(this.data, this.offset);
      return this.offset += 3, a;
    }
    /**
     * Read int24be.
     * @returns {Number}
     */
    readI24BE() {
      this.check(3);
      const a = e.readI24BE(this.data, this.offset);
      return this.offset += 3, a;
    }
    /**
     * Read int32le.
     * @returns {Number}
     */
    readI32() {
      this.check(4);
      const a = e.readI32(this.data, this.offset);
      return this.offset += 4, a;
    }
    /**
     * Read int32be.
     * @returns {Number}
     */
    readI32BE() {
      this.check(4);
      const a = e.readI32BE(this.data, this.offset);
      return this.offset += 4, a;
    }
    /**
     * Read int40le.
     * @returns {Number}
     */
    readI40() {
      this.check(5);
      const a = e.readI40(this.data, this.offset);
      return this.offset += 5, a;
    }
    /**
     * Read int40be.
     * @returns {Number}
     */
    readI40BE() {
      this.check(5);
      const a = e.readI40BE(this.data, this.offset);
      return this.offset += 5, a;
    }
    /**
     * Read int48le.
     * @returns {Number}
     */
    readI48() {
      this.check(6);
      const a = e.readI48(this.data, this.offset);
      return this.offset += 6, a;
    }
    /**
     * Read int48be.
     * @returns {Number}
     */
    readI48BE() {
      this.check(6);
      const a = e.readI48BE(this.data, this.offset);
      return this.offset += 6, a;
    }
    /**
     * Read int56le.
     * @returns {Number}
     */
    readI56() {
      this.check(7);
      const a = e.readI56(this.data, this.offset);
      return this.offset += 7, a;
    }
    /**
     * Read int56be.
     * @returns {Number}
     */
    readI56BE() {
      this.check(7);
      const a = e.readI56BE(this.data, this.offset);
      return this.offset += 7, a;
    }
    /**
     * Read int56le.
     * @returns {BigInt}
     */
    readBigI56() {
      this.check(7);
      const a = e.readBigI56(this.data, this.offset);
      return this.offset += 7, a;
    }
    /**
     * Read int56be.
     * @returns {BigInt}
     */
    readBigI56BE() {
      this.check(7);
      const a = e.readBigI56BE(this.data, this.offset);
      return this.offset += 7, a;
    }
    /**
     * Read int64le as a js number.
     * @returns {Number}
     * @throws on num > MAX_SAFE_INTEGER
     */
    readI64() {
      this.check(8);
      const a = e.readI64(this.data, this.offset);
      return this.offset += 8, a;
    }
    /**
     * Read int64be as a js number.
     * @returns {Number}
     * @throws on num > MAX_SAFE_INTEGER
     */
    readI64BE() {
      this.check(8);
      const a = e.readI64BE(this.data, this.offset);
      return this.offset += 8, a;
    }
    /**
     * Read int64le as a BigInt.
     * @returns {BigInt}
     */
    readBigI64() {
      this.check(8);
      const a = e.readBigI64(this.data, this.offset);
      return this.offset += 8, a;
    }
    /**
     * Read int64be as a BigInt.
     * @returns {BigInt}
     */
    readBigI64BE() {
      this.check(8);
      const a = e.readBigI64BE(this.data, this.offset);
      return this.offset += 8, a;
    }
    /**
     * Read float le.
     * @returns {Number}
     */
    readFloat() {
      this.check(4);
      const a = e.readFloat(this.data, this.offset);
      return this.offset += 4, a;
    }
    /**
     * Read float be.
     * @returns {Number}
     */
    readFloatBE() {
      this.check(4);
      const a = e.readFloatBE(this.data, this.offset);
      return this.offset += 4, a;
    }
    /**
     * Read double float le.
     * @returns {Number}
     */
    readDouble() {
      this.check(8);
      const a = e.readDouble(this.data, this.offset);
      return this.offset += 8, a;
    }
    /**
     * Read double float be.
     * @returns {Number}
     */
    readDoubleBE() {
      this.check(8);
      const a = e.readDoubleBE(this.data, this.offset);
      return this.offset += 8, a;
    }
    /**
     * Read a varint.
     * @returns {Number}
     */
    readVarint() {
      const { size: a, value: g } = e.readVarint(this.data, this.offset);
      return this.offset += a, g;
    }
    /**
     * Read a varint (type 2).
     * @returns {Number}
     */
    readVarint2() {
      const { size: a, value: g } = e.readVarint2(this.data, this.offset);
      return this.offset += a, g;
    }
    /**
     * Read N bytes (will do a fast slice if zero copy).
     * @param {Number} size
     * @param {Boolean?} [zeroCopy = false] - Do a fast buffer
     * slice instead of allocating a new buffer (warning:
     * may cause memory leaks if not used with care).
     * @returns {Buffer}
     */
    readBytes(a, g = !1) {
      s(a >>> 0 === a, "size", "integer"), s(typeof g == "boolean", "zeroCopy", "boolean"), this.check(a);
      let c;
      return this.zeroCopy || g ? c = this.data.slice(this.offset, this.offset + a) : (c = v.allocUnsafeSlow(a), this.data.copy(c, 0, this.offset, this.offset + a)), this.offset += a, c;
    }
    /**
     * Read a varint number of bytes (will do a fast slice if zero copy).
     * @param {Boolean} [zeroCopy=false] - Do a fast buffer
     * slice instead of allocating a new buffer (warning:
     * may cause memory leaks if not used with care).
     * @returns {Buffer}
     */
    readVarBytes(a = !1) {
      return this.readBytes(this.readVarint(), a);
    }
    /**
     * Slice N bytes and create a child reader.
     * @param {Number} size
     * @returns {BufferReader}
     */
    readChild(a) {
      s(a >>> 0 === a, "size", "integer"), this.check(a);
      const g = this.data.slice(0, this.offset + a), c = new this.constructor(g);
      return c.offset = this.offset, this.offset += a, c;
    }
    /**
     * Read a string.
     * @param {Number} size
     * @param {BufferEncoding?} [enc] - Any buffer-supported encoding.
     * @returns {String}
     */
    readString(a, g) {
      g == null && (g = "binary"), s(a >>> 0 === a, "size", "integer"), s(typeof g == "string", "enc", "string"), this.check(a);
      const c = this.data.toString(g, this.offset, this.offset + a);
      return this.offset += a, c;
    }
    /**
     * Read a 32-byte hash.
     * @param {BufferEncoding} [enc] - `"hex"` or `null`.
     * @returns {Buffer|String}
     */
    readHash(a) {
      return a ? this.readString(32, a) : this.readBytes(32);
    }
    /**
     * Read string of a varint length.
     * @param {BufferEncoding} enc - Any buffer-supported encoding.
     * @param {Number?} limit - Size limit.
     * @returns {String}
     */
    readVarString(a, g = 0) {
      a == null && (a = "binary"), s(typeof a == "string", "enc", "string"), s(g >>> 0 === g, "limit", "integer");
      const c = this.readVarint();
      if (g !== 0 && c > g)
        throw new u(this.offset, "String exceeds limit");
      return this.readString(c, a);
    }
    /**
     * Read a null-terminated string.
     * @param {BufferEncoding} enc - Any buffer-supported encoding.
     * @returns {String}
     */
    readNullString(a) {
      a == null && (a = "binary"), s(typeof a == "string", "enc", "string");
      let g = this.offset;
      for (; g < this.data.length && this.data[g] !== 0; g++)
        ;
      if (g === this.data.length)
        throw new u(this.offset, "No NUL terminator");
      const c = this.readString(g - this.offset, a);
      return this.offset = g + 1, c;
    }
    /**
     * Create a checksum from the last start position.
     * @param {Function|Object} hash
     * @returns {Number} Checksum.
     */
    createChecksum(a) {
      (!a || typeof a.digest != "function") && s(typeof a == "function", "hash", "function");
      let g = 0;
      this.stack.length > 0 && (g = this.stack[this.stack.length - 1]);
      const c = this.data.slice(g, this.offset), p = a.digest ? a.digest(c) : a(c);
      return e.readU32(p, 0);
    }
    /**
     * Verify a 4-byte checksum against a calculated checksum.
     * @param {Function} hash
     * @returns {Number} checksum
     * @throws on bad checksum
     */
    verifyChecksum(a) {
      const g = this.createChecksum(a), c = this.readU32();
      if (g !== c)
        throw new u(this.offset, "Checksum mismatch");
      return g;
    }
  }
  return De = l, De;
}
var Te, lr;
function yr() {
  if (lr) return Te;
  lr = 1;
  const s = ee(), e = Ae(), u = he(), w = 0, l = 1, E = 2, a = 3, g = 4, c = 5, p = 6, B = 7, U = 8, F = 9, D = 10, T = 11, A = 12, _ = 13, O = 14, V = 15, it = 16, J = 17, P = 18, G = 19, Y = 20, et = 21, wt = 22, xt = 23, mt = 24, Ut = 25, m = 26, R = 27, N = 28, M = 29, nt = 30, Z = 31, tt = 32, Q = 33, gt = 34, Bt = 35, _t = 36, H = 37, rt = 38, Tt = 39, Ct = 40, Ot = 41, Vt = 42, At = 43, dt = 44, Rt = 45, Dt = 46, Jt = 47, zt = 48, yt = 49, kt = 50, $t = 51, qt = 52;
  class Lt {
    /**
     * Create a buffer writer.
     * @constructor
     */
    constructor() {
      this.ops = [], this.offset = 0;
    }
    /**
     * Allocate and render the final buffer.
     * @returns {Buffer} Rendered buffer.
     */
    render() {
      const d = v.allocUnsafeSlow(this.offset);
      let o = 0;
      for (const t of this.ops)
        switch (t.type) {
          case w:
            o += t.value;
            break;
          case l:
            o = e.writeU8(d, t.value, o);
            break;
          case E:
            o = e.writeU16(d, t.value, o);
            break;
          case a:
            o = e.writeU16BE(d, t.value, o);
            break;
          case g:
            o = e.writeU24(d, t.value, o);
            break;
          case c:
            o = e.writeU24BE(d, t.value, o);
            break;
          case p:
            o = e.writeU32(d, t.value, o);
            break;
          case B:
            o = e.writeU32BE(d, t.value, o);
            break;
          case U:
            o = e.writeU40(d, t.value, o);
            break;
          case F:
            o = e.writeU40BE(d, t.value, o);
            break;
          case D:
            o = e.writeU48(d, t.value, o);
            break;
          case T:
            o = e.writeU48BE(d, t.value, o);
            break;
          case A:
            o = e.writeU56(d, t.value, o);
            break;
          case _:
            o = e.writeU56BE(d, t.value, o);
            break;
          case O:
            o = e.writeU64(d, t.value, o);
            break;
          case V:
            o = e.writeU64BE(d, t.value, o);
            break;
          case it:
            o = e.writeI8(d, t.value, o);
            break;
          case J:
            o = e.writeI16(d, t.value, o);
            break;
          case P:
            o = e.writeI16BE(d, t.value, o);
            break;
          case G:
            o = e.writeI24(d, t.value, o);
            break;
          case Y:
            o = e.writeI24BE(d, t.value, o);
            break;
          case et:
            o = e.writeI32(d, t.value, o);
            break;
          case wt:
            o = e.writeI32BE(d, t.value, o);
            break;
          case xt:
            o = e.writeI40(d, t.value, o);
            break;
          case mt:
            o = e.writeI40BE(d, t.value, o);
            break;
          case Ut:
            o = e.writeI48(d, t.value, o);
            break;
          case m:
            o = e.writeI48BE(d, t.value, o);
            break;
          case R:
            o = e.writeI56(d, t.value, o);
            break;
          case N:
            o = e.writeI56BE(d, t.value, o);
            break;
          case M:
            o = e.writeI64(d, t.value, o);
            break;
          case nt:
            o = e.writeI64BE(d, t.value, o);
            break;
          case Z:
            o = e.writeFloat(d, t.value, o);
            break;
          case tt:
            o = e.writeFloatBE(d, t.value, o);
            break;
          case Q:
            o = e.writeDouble(d, t.value, o);
            break;
          case gt:
            o = e.writeDoubleBE(d, t.value, o);
            break;
          case Bt:
            o = e.writeVarint(d, t.value, o);
            break;
          case _t:
            o = e.writeVarint2(d, t.value, o);
            break;
          case H:
            o += t.data.copy(d, o);
            break;
          case rt:
            o += d.write(t.value, o, t.enc);
            break;
          case Tt:
            o += t.func(d.slice(0, o)).copy(d, o, 0, 4);
            break;
          case Ct:
            d.fill(t.value, o, o + t.size), o += t.size;
            break;
          case Ot:
            o = e.writeBigU56(d, t.value, o);
            break;
          case Vt:
            o = e.writeBigU56BE(d, t.value, o);
            break;
          case At:
            o = e.writeBigU64(d, t.value, o);
            break;
          case dt:
            o = e.writeBigU64BE(d, t.value, o);
            break;
          case Rt:
            o = e.writeBigI56(d, t.value, o);
            break;
          case Dt:
            o = e.writeBigI56BE(d, t.value, o);
            break;
          case Jt:
            o = e.writeBigI64(d, t.value, o);
            break;
          case zt:
            o = e.writeBigI64BE(d, t.value, o);
            break;
          case yt:
            o = e.writeBigU128(d, t.value, o);
            break;
          case kt:
            o = e.writeBigU128BE(d, t.value, o);
            break;
          case $t:
            o = e.writeBigU256(d, t.value, o);
            break;
          case qt:
            o = e.writeBigU256BE(d, t.value, o);
            break;
          default:
            throw new Error("Invalid type.");
        }
      if (o !== d.length)
        throw new u(o, "Out of bounds write");
      return this.destroy(), d;
    }
    /**
     * Allocate and encode the final buffer.
     * @returns {Buffer} Encoded buffer.
     */
    encode() {
      return this.render();
    }
    /**
     * Finish rendering the buffer. Fill
     * remaining bytes with zeroes.
     * @param {Number} size
     * @returns {Buffer} Rendered buffer.
     */
    finish(d) {
      if (s(d >>> 0 === d, "size", "integer"), this.offset > d)
        throw new u(this.offset, "Out of bounds write");
      return this.fill(0, d - this.offset), this.render();
    }
    /**
     * Get size of data written so far.
     * @returns {Number}
     */
    getSize() {
      return this.offset;
    }
    /**
     * Seek to relative offset.
     * @param {Number} off
     * @returns {BufferWriter}
     */
    seek(d) {
      if (s(Number.isSafeInteger(d), "off", "integer"), this.offset + d < 0)
        throw new u(this.offset, "Out of bounds write");
      return this.offset += d, this.ops.push(new C(w, d)), this;
    }
    /**
     * Destroy the buffer writer. Remove references to `ops`.
     * @returns {BufferWriter}
     */
    destroy() {
      return this.ops.length = 0, this.offset = 0, this;
    }
    /**
     * Write uint8.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeU8(d) {
      return this.offset += 1, this.ops.push(new C(l, d)), this;
    }
    /**
     * Write uint16le.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeU16(d) {
      return this.offset += 2, this.ops.push(new C(E, d)), this;
    }
    /**
     * Write uint16be.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeU16BE(d) {
      return this.offset += 2, this.ops.push(new C(a, d)), this;
    }
    /**
     * Write uint24le.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeU24(d) {
      return this.offset += 3, this.ops.push(new C(g, d)), this;
    }
    /**
     * Write uint24be.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeU24BE(d) {
      return this.offset += 3, this.ops.push(new C(c, d)), this;
    }
    /**
     * Write uint32le.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeU32(d) {
      return this.offset += 4, this.ops.push(new C(p, d)), this;
    }
    /**
     * Write uint32be.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeU32BE(d) {
      return this.offset += 4, this.ops.push(new C(B, d)), this;
    }
    /**
     * Write uint40le.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeU40(d) {
      return this.offset += 5, this.ops.push(new C(U, d)), this;
    }
    /**
     * Write uint40be.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeU40BE(d) {
      return this.offset += 5, this.ops.push(new C(F, d)), this;
    }
    /**
     * Write uint48le.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeU48(d) {
      return this.offset += 6, this.ops.push(new C(D, d)), this;
    }
    /**
     * Write uint48be.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeU48BE(d) {
      return this.offset += 6, this.ops.push(new C(T, d)), this;
    }
    /**
     * Write uint56le.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeU56(d) {
      return this.offset += 7, this.ops.push(new C(A, d)), this;
    }
    /**
     * Write uint56be.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeU56BE(d) {
      return this.offset += 7, this.ops.push(new C(_, d)), this;
    }
    /**
     * Write uint56le.
     * @param {BigInt} value
     * @returns {BufferWriter}
     */
    writeBigU56(d) {
      return this.offset += 7, this.ops.push(new ct(Ot, d)), this;
    }
    /**
     * Write uint56be.
     * @param {BigInt} value
     * @returns {BufferWriter}
     */
    writeBigU56BE(d) {
      return this.offset += 7, this.ops.push(new ct(Vt, d)), this;
    }
    /**
     * Write uint64le.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeU64(d) {
      return this.offset += 8, this.ops.push(new C(O, d)), this;
    }
    /**
     * Write uint64be.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeU64BE(d) {
      return this.offset += 8, this.ops.push(new C(V, d)), this;
    }
    /**
     * Write uint64le.
     * @param {BigInt} value
     * @returns {BufferWriter}
     */
    writeBigU64(d) {
      return this.offset += 8, this.ops.push(new ct(At, d)), this;
    }
    /**
     * Write uint64be.
     * @param {BigInt} value
     * @returns {BufferWriter}
     */
    writeBigU64BE(d) {
      return this.offset += 8, this.ops.push(new ct(dt, d)), this;
    }
    /**
     * Write uint128le.
     * @param {BigInt} value
     * @returns {BufferWriter}
     */
    writeBigU128(d) {
      return this.offset += 16, this.ops.push(new ct(yt, d)), this;
    }
    /**
     * Write uint128be.
     * @param {BigInt} value
     * @returns {BufferWriter}
     */
    writeBigU128BE(d) {
      return this.offset += 16, this.ops.push(new ct(kt, d)), this;
    }
    /**
     * Write uint256le.
     * @param {BigInt} value
     * @returns {BufferWriter}
     */
    writeBigU256(d) {
      return this.offset += 32, this.ops.push(new ct($t, d)), this;
    }
    /**
     * Write uint256be.
     * @param {BigInt} value
     * @returns {BufferWriter}
     */
    writeBigU256BE(d) {
      return this.offset += 32, this.ops.push(new ct(qt, d)), this;
    }
    /**
     * Write int8.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeI8(d) {
      return this.offset += 1, this.ops.push(new C(it, d)), this;
    }
    /**
     * Write int16le.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeI16(d) {
      return this.offset += 2, this.ops.push(new C(J, d)), this;
    }
    /**
     * Write int16be.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeI16BE(d) {
      return this.offset += 2, this.ops.push(new C(P, d)), this;
    }
    /**
     * Write int24le.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeI24(d) {
      return this.offset += 3, this.ops.push(new C(G, d)), this;
    }
    /**
     * Write int24be.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeI24BE(d) {
      return this.offset += 3, this.ops.push(new C(Y, d)), this;
    }
    /**
     * Write int32le.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeI32(d) {
      return this.offset += 4, this.ops.push(new C(et, d)), this;
    }
    /**
     * Write int32be.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeI32BE(d) {
      return this.offset += 4, this.ops.push(new C(wt, d)), this;
    }
    /**
     * Write int40le.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeI40(d) {
      return this.offset += 5, this.ops.push(new C(xt, d)), this;
    }
    /**
     * Write int40be.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeI40BE(d) {
      return this.offset += 5, this.ops.push(new C(mt, d)), this;
    }
    /**
     * Write int48le.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeI48(d) {
      return this.offset += 6, this.ops.push(new C(Ut, d)), this;
    }
    /**
     * Write int48be.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeI48BE(d) {
      return this.offset += 6, this.ops.push(new C(m, d)), this;
    }
    /**
     * Write int56le.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeI56(d) {
      return this.offset += 7, this.ops.push(new C(R, d)), this;
    }
    /**
     * Write int56be.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeI56BE(d) {
      return this.offset += 7, this.ops.push(new C(N, d)), this;
    }
    /**
     * Write int56le.
     * @param {BigInt} value
     * @returns {BufferWriter}
     */
    writeBigI56(d) {
      return this.offset += 7, this.ops.push(new ct(Rt, d)), this;
    }
    /**
     * Write int56be.
     * @param {BigInt} value
     * @returns {BufferWriter}
     */
    writeBigI56BE(d) {
      return this.offset += 7, this.ops.push(new ct(Dt, d)), this;
    }
    /**
     * Write int64le.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeI64(d) {
      return this.offset += 8, this.ops.push(new C(M, d)), this;
    }
    /**
     * Write int64be.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeI64BE(d) {
      return this.offset += 8, this.ops.push(new C(nt, d)), this;
    }
    /**
     * Write int64le.
     * @param {BigInt} value
     * @returns {BufferWriter}
     */
    writeBigI64(d) {
      return this.offset += 8, this.ops.push(new ct(Jt, d)), this;
    }
    /**
     * Write int64be.
     * @param {BigInt} value
     * @returns {BufferWriter}
     */
    writeBigI64BE(d) {
      return this.offset += 8, this.ops.push(new ct(zt, d)), this;
    }
    /**
     * Write float le.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeFloat(d) {
      return this.offset += 4, this.ops.push(new C(Z, d)), this;
    }
    /**
     * Write float be.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeFloatBE(d) {
      return this.offset += 4, this.ops.push(new C(tt, d)), this;
    }
    /**
     * Write double le.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeDouble(d) {
      return this.offset += 8, this.ops.push(new C(Q, d)), this;
    }
    /**
     * Write double be.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeDoubleBE(d) {
      return this.offset += 8, this.ops.push(new C(gt, d)), this;
    }
    /**
     * Write a varint.
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeVarint(d) {
      return this.offset += e.sizeVarint(d), this.ops.push(new C(Bt, d)), this;
    }
    /**
     * Write a varint (type 2).
     * @param {Number} value
     * @returns {BufferWriter}
     */
    writeVarint2(d) {
      return this.offset += e.sizeVarint2(d), this.ops.push(new C(_t, d)), this;
    }
    /**
     * Write bytes.
     * @param {Buffer} value
     * @returns {BufferWriter}
     */
    writeBytes(d) {
      return s(v.isBuffer(d), "value", "buffer"), d.length === 0 ? this : (this.offset += d.length, this.ops.push(new Ft(H, d)), this);
    }
    /**
     * Write bytes with a varint length before them.
     * @param {Buffer} value
     * @returns {BufferWriter}
     */
    writeVarBytes(d) {
      return s(v.isBuffer(d), "value", "buffer"), this.offset += e.sizeVarint(d.length), this.ops.push(new C(Bt, d.length)), d.length === 0 ? this : (this.offset += d.length, this.ops.push(new Ft(H, d)), this);
    }
    /**
     * Copy bytes.
     * @param {Buffer} value
     * @param {Number} start
     * @param {Number} end
     * @returns {BufferWriter}
     */
    copy(d, o, t) {
      s(v.isBuffer(d), "value", "buffer"), s(o >>> 0 === o, "start", "integer"), s(t >>> 0 === t, "end", "integer"), s(t >= o, "start", "integer");
      const i = d.slice(o, t);
      return this.writeBytes(i), this;
    }
    /**
     * Write string to buffer.
     * @param {String} value
     * @param {BufferEncoding} [enc='binary'] - Any buffer-supported encoding.
     * @returns {BufferWriter}
     */
    writeString(d, o) {
      return o == null && (o = "binary"), s(typeof d == "string", "value", "string"), s(typeof o == "string", "enc", "string"), d.length === 0 ? this : (this.offset += v.byteLength(d, o), this.ops.push(new ut(rt, d, o)), this);
    }
    /**
     * Write a 32 byte hash.
     * @param {Buffer|String} value
     * @returns {BufferWriter}
     */
    writeHash(d) {
      return typeof d != "string" ? (s(v.isBuffer(d), "value", "buffer"), s(d.length === 32, "value", "32-byte hash"), this.writeBytes(d), this) : (s(d.length === 64, "value", "32-byte hash"), this.writeString(d, "hex"), this);
    }
    /**
     * Write a string with a varint length before it.
     * @param {String} value
     * @param {BufferEncoding} [enc='binary'] - Any buffer-supported encoding.
     * @returns {BufferWriter}
     */
    writeVarString(d, o) {
      if (o == null && (o = "binary"), s(typeof d == "string", "value", "string"), s(typeof o == "string", "enc", "string"), d.length === 0)
        return this.ops.push(new C(Bt, 0)), this;
      const t = v.byteLength(d, o);
      return this.offset += e.sizeVarint(t), this.offset += t, this.ops.push(new C(Bt, t)), this.ops.push(new ut(rt, d, o)), this;
    }
    /**
     * Write a null-terminated string.
     * @param {String} value
     * @param {BufferEncoding} [enc='binary'] - Any buffer-supported encoding.
     * @returns {BufferWriter}
     */
    writeNullString(d, o) {
      return this.writeString(d, o), this.writeU8(0), this;
    }
    /**
     * Calculate and write a checksum for the data written so far.
     * @param {Function|Object} hash
     * @returns {BufferWriter}
     */
    writeChecksum(d) {
      return d && typeof d.digest == "function" && (d = d.digest.bind(d)), s(typeof d == "function", "hash", "function"), this.offset += 4, this.ops.push(new Mt(Tt, d)), this;
    }
    /**
     * Fill N bytes with value.
     * @param {Number} value
     * @param {Number} size
     * @returns {BufferWriter}
     */
    fill(d, o) {
      return s((d & 255) === d, "value", "byte"), s(o >>> 0 === o, "size", "integer"), o === 0 ? this : (this.offset += o, this.ops.push(new Zt(Ct, d, o)), this);
    }
    /**
     * Pad N bytes with value.
     * @param {Number} size
     * @param {Number} [value=0x00]
     * @returns {BufferWriter}
     */
    pad(d, o = 0) {
      return this.fill(o, d);
    }
  }
  class Et {
    /**
     * @param {Number} type
     */
    constructor(d) {
      this.type = d;
    }
  }
  class C extends Et {
    constructor(d, o) {
      super(d), this.value = o;
    }
  }
  class ct extends Et {
    constructor(d, o) {
      super(d), this.value = o;
    }
  }
  class Ft extends Et {
    constructor(d, o) {
      super(d), this.data = o;
    }
  }
  class ut extends Et {
    constructor(d, o, t) {
      super(d), this.value = o, this.enc = t;
    }
  }
  class Mt extends Et {
    constructor(d, o) {
      super(d), this.func = o;
    }
  }
  class Zt extends Et {
    constructor(d, o, t) {
      super(d), this.value = o, this.size = t;
    }
  }
  return Te = Lt, Te;
}
var Ce, wr;
function kr() {
  if (wr) return Ce;
  wr = 1;
  const s = ee(), e = Ae(), u = he(), w = v.alloc(0), l = 102400;
  let E = null;
  class a {
    /**
     * Statically allocated buffer writer.
     * @constructor
     * @param {Number|Buffer} [options]
     */
    constructor(c) {
      this.data = w, this.offset = 0, c != null && this.init(c);
    }
    /**
     * Assertion.
     * @param {Number} size
     */
    check(c) {
      if (this.offset + c > this.data.length)
        throw new u(this.offset, "Out of bounds write", this.check);
    }
    /**
     * Initialize options.
     * @param {Number|Buffer} options
     * @returns {StaticWriter}
     */
    init(c) {
      return v.isBuffer(c) ? (this.data = c, this.offset = 0, this) : (s(c >>> 0 === c, "size", "integer"), this.data = v.allocUnsafeSlow(c), this.offset = 0, this);
    }
    /**
     * Allocate writer from preallocated 100kb pool.
     * @param {Number} size
     * @returns {StaticWriter}
     */
    static pool(c) {
      if (s(c >>> 0 === c, "size", "integer"), c <= l) {
        E || (E = v.allocUnsafeSlow(l));
        const p = new a();
        return p.data = E.slice(0, c), p;
      }
      return new a(c);
    }
    /**
     * Allocate and render the final buffer.
     * @returns {Buffer} Rendered buffer.
     */
    render() {
      const { data: c, offset: p } = this;
      if (p !== c.length)
        throw new u(p, "Out of bounds write");
      return this.destroy(), c;
    }
    /**
     * Allocate and encode the final buffer.
     * @returns {Buffer} Encoded buffer.
     */
    encode() {
      return this.render();
    }
    /**
     * Slice the final buffer at written offset.
     * @returns {Buffer} Rendered buffer.
     */
    slice() {
      const { data: c, offset: p } = this;
      if (p > c.length)
        throw new u(p, "Out of bounds write");
      return this.destroy(), c.slice(0, p);
    }
    /**
     * Finish rendering the buffer. Fill
     * remaining bytes with zeroes.
     * @returns {Buffer} Rendered buffer.
     */
    finish() {
      const { data: c, offset: p } = this;
      if (p > c.length)
        throw new u(p, "Out of bounds write");
      return c.fill(0, p, c.length), this.destroy(), c;
    }
    /**
     * Get size of data written so far.
     * @returns {Number}
     */
    getSize() {
      return this.offset;
    }
    /**
     * Seek to relative offset.
     * @param {Number} off
     * @returns {StaticWriter}
     */
    seek(c) {
      if (s(Number.isSafeInteger(c), "off", "integer"), this.offset + c < 0)
        throw new u(this.offset, "Out of bounds write");
      return this.check(c), this.offset += c, this;
    }
    /**
     * Destroy the buffer writer.
     * @returns {StaticWriter}
     */
    destroy() {
      return this.data = w, this.offset = 0, this;
    }
    /**
     * Write uint8.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeU8(c) {
      return this.check(1), this.offset = e.writeU8(this.data, c, this.offset), this;
    }
    /**
     * Write uint16le.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeU16(c) {
      return this.check(2), this.offset = e.writeU16(this.data, c, this.offset), this;
    }
    /**
     * Write uint16be.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeU16BE(c) {
      return this.check(2), this.offset = e.writeU16BE(this.data, c, this.offset), this;
    }
    /**
     * Write uint24le.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeU24(c) {
      return this.check(3), this.offset = e.writeU24(this.data, c, this.offset), this;
    }
    /**
     * Write uint24be.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeU24BE(c) {
      return this.check(3), this.offset = e.writeU24BE(this.data, c, this.offset), this;
    }
    /**
     * Write uint32le.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeU32(c) {
      return this.check(4), this.offset = e.writeU32(this.data, c, this.offset), this;
    }
    /**
     * Write uint32be.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeU32BE(c) {
      return this.check(4), this.offset = e.writeU32BE(this.data, c, this.offset), this;
    }
    /**
     * Write uint40le.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeU40(c) {
      return this.check(5), this.offset = e.writeU40(this.data, c, this.offset), this;
    }
    /**
     * Write uint40be.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeU40BE(c) {
      return this.check(5), this.offset = e.writeU40BE(this.data, c, this.offset), this;
    }
    /**
     * Write uint48le.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeU48(c) {
      return this.check(6), this.offset = e.writeU48(this.data, c, this.offset), this;
    }
    /**
     * Write uint48be.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeU48BE(c) {
      return this.check(6), this.offset = e.writeU48BE(this.data, c, this.offset), this;
    }
    /**
     * Write uint56le.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeU56(c) {
      return this.check(7), this.offset = e.writeU56(this.data, c, this.offset), this;
    }
    /**
     * Write uint56be.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeU56BE(c) {
      return this.check(7), this.offset = e.writeU56BE(this.data, c, this.offset), this;
    }
    /**
     * Write uint56le.
     * @param {BigInt} value
     * @returns {StaticWriter}
     */
    writeBigU56(c) {
      return this.check(7), this.offset = e.writeBigU56(this.data, c, this.offset), this;
    }
    /**
     * Write uint56be.
     * @param {BigInt} value
     * @returns {StaticWriter}
     */
    writeBigU56BE(c) {
      return this.check(7), this.offset = e.writeBigU56BE(this.data, c, this.offset), this;
    }
    /**
     * Write uint64le.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeU64(c) {
      return this.check(8), this.offset = e.writeU64(this.data, c, this.offset), this;
    }
    /**
     * Write uint64be.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeU64BE(c) {
      return this.check(8), this.offset = e.writeU64BE(this.data, c, this.offset), this;
    }
    /**
     * Write uint64le.
     * @param {BigInt} value
     * @returns {StaticWriter}
     */
    writeBigU64(c) {
      return this.check(8), this.offset = e.writeBigU64(this.data, c, this.offset), this;
    }
    /**
     * Write uint64be.
     * @param {BigInt} value
     * @returns {StaticWriter}
     */
    writeBigU64BE(c) {
      return this.check(8), this.offset = e.writeBigU64BE(this.data, c, this.offset), this;
    }
    /**
     * Write uint128le.
     * @param {BigInt} value
     * @returns {StaticWriter}
     */
    writeBigU128(c) {
      return this.check(16), this.offset = e.writeBigU128(this.data, c, this.offset), this;
    }
    /**
     * Write uint128be.
     * @param {BigInt} value
     * @returns {StaticWriter}
     */
    writeBigU128BE(c) {
      return this.check(16), this.offset = e.writeBigU128BE(this.data, c, this.offset), this;
    }
    /**
     * Write uint256le.
     * @param {BigInt} value
     * @returns {StaticWriter}
     */
    writeBigU256(c) {
      return this.check(32), this.offset = e.writeBigU256(this.data, c, this.offset), this;
    }
    /**
     * Write uint256be.
     * @param {BigInt} value
     * @returns {StaticWriter}
     */
    writeBigU256BE(c) {
      return this.check(32), this.offset = e.writeBigU256BE(this.data, c, this.offset), this;
    }
    /**
     * Write int8.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeI8(c) {
      return this.check(1), this.offset = e.writeI8(this.data, c, this.offset), this;
    }
    /**
     * Write int16le.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeI16(c) {
      return this.check(2), this.offset = e.writeI16(this.data, c, this.offset), this;
    }
    /**
     * Write int16be.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeI16BE(c) {
      return this.check(2), this.offset = e.writeI16BE(this.data, c, this.offset), this;
    }
    /**
     * Write int24le.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeI24(c) {
      return this.check(3), this.offset = e.writeI24(this.data, c, this.offset), this;
    }
    /**
     * Write int24be.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeI24BE(c) {
      return this.check(3), this.offset = e.writeI24BE(this.data, c, this.offset), this;
    }
    /**
     * Write int32le.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeI32(c) {
      return this.check(4), this.offset = e.writeI32(this.data, c, this.offset), this;
    }
    /**
     * Write int32be.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeI32BE(c) {
      return this.check(4), this.offset = e.writeI32BE(this.data, c, this.offset), this;
    }
    /**
     * Write int40le.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeI40(c) {
      return this.check(5), this.offset = e.writeI40(this.data, c, this.offset), this;
    }
    /**
     * Write int40be.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeI40BE(c) {
      return this.check(5), this.offset = e.writeI40BE(this.data, c, this.offset), this;
    }
    /**
     * Write int48le.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeI48(c) {
      return this.check(6), this.offset = e.writeI48(this.data, c, this.offset), this;
    }
    /**
     * Write int48be.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeI48BE(c) {
      return this.check(6), this.offset = e.writeI48BE(this.data, c, this.offset), this;
    }
    /**
     * Write int56le.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeI56(c) {
      return this.check(7), this.offset = e.writeI56(this.data, c, this.offset), this;
    }
    /**
     * Write int56be.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeI56BE(c) {
      return this.check(7), this.offset = e.writeI56BE(this.data, c, this.offset), this;
    }
    /**
     * Write int56le.
     * @param {BigInt} value
     * @returns {StaticWriter}
     */
    writeBigI56(c) {
      return this.check(7), this.offset = e.writeBigI56(this.data, c, this.offset), this;
    }
    /**
     * Write int56be.
     * @param {BigInt} value
     * @returns {StaticWriter}
     */
    writeBigI56BE(c) {
      return this.check(7), this.offset = e.writeBigI56BE(this.data, c, this.offset), this;
    }
    /**
     * Write int64le.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeI64(c) {
      return this.check(8), this.offset = e.writeI64(this.data, c, this.offset), this;
    }
    /**
     * Write int64be.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeI64BE(c) {
      return this.check(8), this.offset = e.writeI64BE(this.data, c, this.offset), this;
    }
    /**
     * Write int64le.
     * @param {BigInt} value
     * @returns {StaticWriter}
     */
    writeBigI64(c) {
      return this.check(8), this.offset = e.writeBigI64(this.data, c, this.offset), this;
    }
    /**
     * Write int64be.
     * @param {BigInt} value
     * @returns {StaticWriter}
     */
    writeBigI64BE(c) {
      return this.check(8), this.offset = e.writeBigI64BE(this.data, c, this.offset), this;
    }
    /**
     * Write float le.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeFloat(c) {
      return this.check(4), this.offset = e.writeFloat(this.data, c, this.offset), this;
    }
    /**
     * Write float be.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeFloatBE(c) {
      return this.check(4), this.offset = e.writeFloatBE(this.data, c, this.offset), this;
    }
    /**
     * Write double le.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeDouble(c) {
      return this.check(8), this.offset = e.writeDouble(this.data, c, this.offset), this;
    }
    /**
     * Write double be.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeDoubleBE(c) {
      return this.check(8), this.offset = e.writeDoubleBE(this.data, c, this.offset), this;
    }
    /**
     * Write a varint.
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeVarint(c) {
      return this.offset = e.writeVarint(this.data, c, this.offset), this;
    }
    /**
     * Write a varint (type 2).
     * @param {Number} value
     * @returns {StaticWriter}
     */
    writeVarint2(c) {
      return this.offset = e.writeVarint2(this.data, c, this.offset), this;
    }
    /**
     * Write bytes.
     * @param {Buffer} value
     * @returns {StaticWriter}
     */
    writeBytes(c) {
      return s(v.isBuffer(c), "value", "buffer"), this.check(c.length), this.offset += c.copy(this.data, this.offset), this;
    }
    /**
     * Write bytes with a varint length before them.
     * @param {Buffer} value
     * @returns {StaticWriter}
     */
    writeVarBytes(c) {
      return s(v.isBuffer(c), "value", "buffer"), this.writeVarint(c.length), this.writeBytes(c), this;
    }
    /**
     * Copy bytes.
     * @param {Buffer} value
     * @param {Number} start
     * @param {Number} end
     * @returns {StaticWriter}
     */
    copy(c, p, B) {
      return s(v.isBuffer(c), "value", "buffer"), s(p >>> 0 === p, "start", "integer"), s(B >>> 0 === B, "end", "integer"), s(B >= p, "start", "integer"), this.check(B - p), this.offset += c.copy(this.data, this.offset, p, B), this;
    }
    /**
     * Write string to buffer.
     * @param {String} value
     * @param {BufferEncoding} [enc='binary'] - Any buffer-supported encoding.
     * @returns {StaticWriter}
     */
    writeString(c, p) {
      if (p == null && (p = "binary"), s(typeof c == "string", "value", "string"), s(typeof p == "string", "enc", "string"), c.length === 0)
        return this;
      const B = v.byteLength(c, p);
      return this.check(B), this.offset += this.data.write(c, this.offset, p), this;
    }
    /**
     * Write a 32 byte hash.
     * @param {Buffer|String} value
     * @returns {StaticWriter}
     */
    writeHash(c) {
      return typeof c != "string" ? (s(v.isBuffer(c), "value", "buffer"), s(c.length === 32, "value", "32-byte hash"), this.writeBytes(c), this) : (s(c.length === 64, "value", "32-byte hash"), this.check(32), this.offset += this.data.write(c, this.offset, "hex"), this);
    }
    /**
     * Write a string with a varint length before it.
     * @param {String} value
     * @param {BufferEncoding} [enc='binary'] - Any buffer-supported encoding.
     * @returns {StaticWriter}
     */
    writeVarString(c, p) {
      if (p == null && (p = "binary"), s(typeof c == "string", "value", "string"), s(typeof p == "string", "enc", "string"), c.length === 0)
        return this.writeVarint(0), this;
      const B = v.byteLength(c, p);
      return this.writeVarint(B), this.check(B), this.offset += this.data.write(c, this.offset, p), this;
    }
    /**
     * Write a null-terminated string.
     * @param {String} value
     * @param {BufferEncoding} [enc='binary'] - Any buffer-supported encoding.
     * @returns {StaticWriter}
     */
    writeNullString(c, p) {
      return this.writeString(c, p), this.writeU8(0), this;
    }
    /**
     * Calculate and write a checksum for the data written so far.
     * @param {Function|Object} hash
     * @returns {StaticWriter}
     */
    writeChecksum(c) {
      (!c || typeof c.digest != "function") && s(typeof c == "function", "hash", "function"), this.check(4);
      const p = this.data.slice(0, this.offset);
      return (c.digest ? c.digest(p) : c(p)).copy(this.data, this.offset, 0, 4), this.offset += 4, this;
    }
    /**
     * Fill N bytes with value.
     * @param {Number} value
     * @param {Number} size
     * @returns {StaticWriter}
     */
    fill(c, p) {
      return s((c & 255) === c, "value", "byte"), s(p >>> 0 === p, "size", "integer"), p === 0 ? this : (this.check(p), this.data.fill(c, this.offset, this.offset + p), this.offset += p, this);
    }
    /**
     * Pad N bytes with value.
     * @param {Number} size
     * @param {Number} [value=0x00]
     * @returns {StaticWriter}
     */
    pad(c, p = 0) {
      return this.fill(p, c);
    }
  }
  return Ce = a, Ce;
}
var Oe, Br;
function Di() {
  if (Br) return Oe;
  Br = 1;
  const s = ee(), e = br(), u = yr(), w = kr(), { custom: l } = Ur();
  class E {
    constructor() {
    }
    /**
     * @param {this} obj
     * @returns {this}
     */
    inject(c) {
      return s(c instanceof this.constructor, "obj", "struct"), this.decode(c.encode());
    }
    /**
     * @returns {this}
     */
    clone() {
      return new this.constructor().inject(this);
    }
    /*
     * Bindable
     */
    /**
     * @param {*} [extra]
     * @returns {Number}
     */
    getSize(c) {
      return -1;
    }
    /**
     * @param {BufferWriter|StaticWriter} bw
     * @param {*} [extra]
     * @returns {BufferWriter|StaticWriter}
     */
    write(c, p) {
      return c;
    }
    /**
     * @param {BufferReader} br
     * @param {*} [extra]
     * @returns {this}
     */
    read(c, p) {
      return this;
    }
    /**
     * @returns {String}
     */
    toString() {
      return Object.prototype.toString.call(this);
    }
    /**
     * @param {String} str
     * @param {*} [extra]
     * @returns {this}
     */
    fromString(c, p) {
      return this;
    }
    /**
     * @returns {Object}
     */
    getJSON() {
      return this;
    }
    /**
     * @param {Object} json
     * @param {*} [extra]
     * @returns {this}
     */
    fromJSON(c, p) {
      return this;
    }
    /**
     * @param {Object} options
     * @param {*} [extra]
     * @returns {this}
     */
    fromOptions(c, p) {
      return this;
    }
    /**
     * @param {Object} options
     * @param {*} [extra]
     * @returns {this}
     */
    from(c, p) {
      return this.fromOptions(c, p);
    }
    /**
     * @param {*} [extra]
     * @returns {*}
     */
    format(c) {
      return this.getJSON();
    }
    /*
     * API
     */
    /**
     * @param {*} [extra]
     * @returns {Buffer}
     */
    encode(c) {
      const p = this.getSize(c), B = p === -1 ? new u() : new w(p);
      return this.write(B, c), B.render();
    }
    /**
     * @param {Buffer} data
     * @param {*} [extra]
     * @returns {this}
     */
    decode(c, p) {
      const B = new e(c);
      return this.read(B, p), this;
    }
    /**
     * @param {*} [extra]
     * @returns {String}
     */
    toHex(c) {
      return this.encode(c).toString("hex");
    }
    /**
     * @param {String} str
     * @param {*} [extra]
     * @returns {this}
     */
    fromHex(c, p) {
      s(typeof c == "string", "str", "string");
      const B = c.length >>> 1, U = v.from(c, "hex");
      if (U.length !== B)
        throw new Error("Invalid hex string.");
      return this.decode(U, p);
    }
    /**
     * @param {*} [extra]
     * @returns {String}
     */
    toBase64(c) {
      return this.encode(c).toString("base64");
    }
    /**
     * @param {String} str
     * @param {*} [extra]
     * @returns {this}
     */
    fromBase64(c, p) {
      s(typeof c == "string", "str", "string");
      const B = v.from(c, "base64");
      if (c.length > a(B.length))
        throw new Error("Invalid base64 string.");
      return this.decode(B, p);
    }
    /**
     * @returns {Object}
     */
    toJSON() {
      return this.getJSON();
    }
    [l]() {
      return this.format();
    }
    /*
     * Static API
     */
    /**
     * @template {Struct} T
     * @this {new (...args: any[]) => T}
     * @param {BufferReader} br
     * @param {*} [extra]
     * @returns {T}
     */
    static read(c, p) {
      return new this().read(c, p);
    }
    /**
     * @template {Struct} T
     * @this {new (...args: any[]) => T}
     * @param {Buffer} data
     * @param {*} [extra]
     * @returns {T}
     */
    static decode(c, p) {
      return new this().decode(c, p);
    }
    /**
     * @template {Struct} T
     * @this {new (...args: any[]) => T}
     * @param {String} str
     * @param {*} [extra]
     * @returns {T}
     */
    static fromHex(c, p) {
      return new this().fromHex(c, p);
    }
    /**
     * @template {Struct} T
     * @this {new (...args: any[]) => T}
     * @param {String} str
     * @param {*} [extra]
     * @returns {T}
     */
    static fromBase64(c, p) {
      return new this().fromBase64(c, p);
    }
    /**
     * @template {Struct} T
     * @this {new (...args: any[]) => T}
     * @param {String} str
     * @param {*} [extra]
     * @returns {T}
     */
    static fromString(c, p) {
      return new this().fromString(c, p);
    }
    /**
     * @template {Struct} T
     * @this {new (...args: any[]) => T}
     * @param {Object} json
     * @param {*} [extra]
     * @returns {T}
     */
    static fromJSON(c, p) {
      return new this().fromJSON(c, p);
    }
    /**
     * @template {Struct} T
     * @this {new (...args: any[]) => T}
     * @param {Object} options
     * @param {*} [extra]
     * @returns {T}
     */
    static fromOptions(c, p) {
      return new this().fromOptions(c, p);
    }
    /**
     * @template {Struct} T
     * @this {new (...args: any[]) => T}
     * @param {Object} options
     * @param {*} [extra]
     * @returns {T}
     */
    static from(c, p) {
      return new this().from(c, p);
    }
    /*
     * Aliases
     */
    /**
     * @param {BufferWriter|StaticWriter} bw
     * @param {*} [extra]
     * @returns {BufferWriter|StaticWriter}
     */
    toWriter(c, p) {
      return this.write(c, p);
    }
    /**
     * @param {BufferReader} br
     * @param {*} [extra]
     * @returns {this}
     */
    fromReader(c, p) {
      return this.read(c, p);
    }
    /**
     * @param {*} [extra]
     * @returns {Buffer}
     */
    toRaw(c) {
      return this.encode(c);
    }
    /**
     * @param {Buffer} data
     * @param {*} [extra]
     * @returns {this}
     */
    fromRaw(c, p) {
      return this.decode(c, p);
    }
    /*
     * Static Aliases
     */
    /**
     * @template {Struct} T
     * @this {new (...args: any[]) => T}
     * @param {BufferReader} br
     * @param {*} [extra]
     * @returns {T}
     */
    static fromReader(c, p) {
      return new this().read(c, p);
    }
    /**
     * @template {Struct} T
     * @this {new (...args: any[]) => T}
     * @param {Buffer} data
     * @param {*} [extra]
     * @returns {T}
     */
    static fromRaw(c, p) {
      return new this().decode(c, p);
    }
  }
  function a(g) {
    return (4 * g / 3 + 3 & -4) >>> 0;
  }
  return Oe = E, Oe;
}
var dr;
function Ti() {
  if (dr) return b;
  dr = 1;
  const s = Ur(), e = Ae(), u = ee(), w = he(), l = br(), E = yr(), a = kr(), g = Di();
  b.custom = s, b.encoding = e, b.EncodingError = w, b.BufferReader = l, b.BufferWriter = E, b.StaticWriter = a, b.Struct = g, b.read = function(A, _) {
    return new l(A, _);
  }, b.write = function(A) {
    return A != null ? new a(A) : new E();
  }, b.pool = function(A) {
    return a.pool(A);
  };
  function c(T, A) {
    return function(_, O) {
      if (u(v.isBuffer(_), "data", "buffer"), u(O >>> 0 === O, "off", "integer"), O + A > _.length)
        throw new w(O, "Out of bounds read");
      return T(_, O);
    };
  }
  function p(T) {
    return function(A, _, O) {
      if (u(v.isBuffer(A), "data", "buffer"), u(_ >>> 0 === _, "off", "integer"), u(O >>> 0 === O, "len", "integer"), _ + O > A.length)
        throw new w(_, "Out of bounds read");
      return T(A, _, O);
    };
  }
  function B(T) {
    return function(A, _) {
      return u(v.isBuffer(A), "data", "buffer"), u(_ >>> 0 === _, "off", "integer"), T(A, _);
    };
  }
  function U(T, A) {
    return function(_, O, V) {
      if (u(v.isBuffer(_), "data", "buffer"), u(V >>> 0 === V, "off", "integer"), V + A > _.length)
        throw new w(V, "Out of bounds write");
      return T(_, O, V);
    };
  }
  function F(T) {
    return function(A, _, O, V) {
      if (u(v.isBuffer(A), "data", "buffer"), u(O >>> 0 === O, "off", "integer"), u(V >>> 0 === V, "len", "integer"), O + V > A.length)
        throw new w(O, "Out of bounds write");
      return T(A, _, O, V);
    };
  }
  function D(T, A) {
    return function(_, O, V) {
      if (u(v.isBuffer(_), "data", "buffer"), u(V >>> 0 === V, "off", "integer"), V + A(O) > _.length)
        throw new w(V, "Out of bounds write");
      return T(_, O, V);
    };
  }
  return b.readU = p(e.readU), b.readBigU256 = c(e.readBigU256, 32), b.readBigU128 = c(e.readBigU128, 16), b.readBigU64 = c(e.readBigU64, 8), b.readBigU56 = c(e.readBigU56, 7), b.readU64 = c(e.readU64, 8), b.readU56 = c(e.readU56, 7), b.readU48 = c(e.readU48, 6), b.readU40 = c(e.readU40, 5), b.readU32 = c(e.readU32, 4), b.readU24 = c(e.readU24, 3), b.readU16 = c(e.readU16, 2), b.readU8 = c(e.readU8, 1), b.readUBE = p(e.readUBE), b.readBigU256BE = c(e.readBigU256BE, 32), b.readBigU128BE = c(e.readBigU128BE, 16), b.readBigU64BE = c(e.readBigU64BE, 8), b.readBigU56BE = c(e.readBigU56BE, 7), b.readU64BE = c(e.readU64BE, 8), b.readU56BE = c(e.readU56BE, 7), b.readU48BE = c(e.readU48BE, 6), b.readU40BE = c(e.readU40BE, 5), b.readU32BE = c(e.readU32BE, 4), b.readU24BE = c(e.readU24BE, 3), b.readU16BE = c(e.readU16BE, 2), b.readI = p(e.readI), b.readBigI64 = c(e.readBigI64, 8), b.readBigI56 = c(e.readBigI56, 7), b.readI64 = c(e.readI64, 8), b.readI56 = c(e.readI56, 7), b.readI48 = c(e.readI48, 6), b.readI40 = c(e.readI40, 5), b.readI32 = c(e.readI32, 4), b.readI24 = c(e.readI24, 3), b.readI16 = c(e.readI16, 2), b.readI8 = c(e.readI8, 1), b.readIBE = p(e.readIBE), b.readBigI64BE = c(e.readBigI64BE, 8), b.readBigI56BE = c(e.readBigI56BE, 7), b.readI64BE = c(e.readI64BE, 8), b.readI56BE = c(e.readI56BE, 7), b.readI48BE = c(e.readI48BE, 6), b.readI40BE = c(e.readI40BE, 5), b.readI32BE = c(e.readI32BE, 4), b.readI24BE = c(e.readI24BE, 3), b.readI16BE = c(e.readI16BE, 2), b.readFloat = c(e.readFloat, 4), b.readFloatBE = c(e.readFloatBE, 4), b.readDouble = c(e.readDouble, 8), b.readDoubleBE = c(e.readDoubleBE, 8), b.writeU = F(e.writeU), b.writeBigU256 = U(e.writeBigU256, 32), b.writeBigU128 = U(e.writeBigU128, 16), b.writeBigU64 = U(e.writeBigU64, 8), b.writeBigU56 = U(e.writeBigU56, 7), b.writeU64 = U(e.writeU64, 8), b.writeU56 = U(e.writeU56, 7), b.writeU48 = U(e.writeU48, 6), b.writeU40 = U(e.writeU40, 5), b.writeU32 = U(e.writeU32, 4), b.writeU24 = U(e.writeU24, 3), b.writeU16 = U(e.writeU16, 2), b.writeU8 = U(e.writeU8, 1), b.writeUBE = F(e.writeUBE), b.writeBigU256BE = U(e.writeBigU256BE, 32), b.writeBigU128BE = U(e.writeBigU128BE, 16), b.writeBigU64BE = U(e.writeBigU64BE, 8), b.writeBigU56BE = U(e.writeBigU56BE, 7), b.writeU64BE = U(e.writeU64BE, 8), b.writeU56BE = U(e.writeU56BE, 7), b.writeU48BE = U(e.writeU48BE, 6), b.writeU40BE = U(e.writeU40BE, 5), b.writeU32BE = U(e.writeU32BE, 4), b.writeU24BE = U(e.writeU24BE, 3), b.writeU16BE = U(e.writeU16BE, 2), b.writeI = F(e.writeI), b.writeBigI64 = U(e.writeBigI64, 8), b.writeBigI56 = U(e.writeBigI56, 7), b.writeI64 = U(e.writeI64, 8), b.writeI56 = U(e.writeI56, 7), b.writeI48 = U(e.writeI48, 6), b.writeI40 = U(e.writeI40, 5), b.writeI32 = U(e.writeI32, 4), b.writeI24 = U(e.writeI24, 3), b.writeI16 = U(e.writeI16, 2), b.writeI8 = U(e.writeI8, 1), b.writeIBE = F(e.writeIBE), b.writeBigI64BE = U(e.writeBigI64BE, 8), b.writeBigI56BE = U(e.writeBigI56BE, 7), b.writeI64BE = U(e.writeI64BE, 8), b.writeI56BE = U(e.writeI56BE, 7), b.writeI48BE = U(e.writeI48BE, 6), b.writeI40BE = U(e.writeI40BE, 5), b.writeI32BE = U(e.writeI32BE, 4), b.writeI24BE = U(e.writeI24BE, 3), b.writeI16BE = U(e.writeI16BE, 2), b.writeFloat = U(e.writeFloat, 4), b.writeFloatBE = U(e.writeFloatBE, 4), b.writeDouble = U(e.writeDouble, 8), b.writeDoubleBE = U(e.writeDoubleBE, 8), b.readVarint = B(e.readVarint), b.writeVarint = D(e.writeVarint, e.sizeVarint), b.sizeVarint = e.sizeVarint, b.readVarint2 = B(e.readVarint2), b.writeVarint2 = D(e.writeVarint2, e.sizeVarint2), b.sizeVarint2 = e.sizeVarint2, b.sliceBytes = e.sliceBytes, b.readBytes = e.readBytes, b.writeBytes = e.writeBytes, b.readString = e.readString, b.writeString = e.writeString, b.realloc = e.realloc, b.copy = e.copy, b.concat = e.concat, b.sizeVarBytes = e.sizeVarBytes, b.sizeVarlen = e.sizeVarlen, b.sizeVarString = e.sizeVarString, b;
}
var Ci = Ti();
const Ue = /* @__PURE__ */ Fi(Ci);
/*!
 * assert.js - assert for bcrypto
 * Copyright (c) 2020, Christopher Jeffrey (MIT License).
 * Modified to ES syntax by Olav (hansekontor), 2025
 * https://github.com/bcoin-org/bcrypto
 */
function ot(s, e) {
  if (!s) {
    const u = new Error(e || "Assertion failed");
    throw Error.captureStackTrace && Error.captureStackTrace(u, ot), u;
  }
}
class Ge {
  /**
   * Create an HMAC.
   * @param {Function} Hash
   * @param {Number} size
   * @param {Array} [x=[]]
   * @param {Array} [y=[]]
   */
  constructor(e, u, w = [], l = []) {
    ot(typeof e == "function"), ot(u >>> 0 === u), ot(Array.isArray(w)), ot(Array.isArray(l)), this.hash = e, this.size = u, this.x = w, this.y = l, this.inner = new e(), this.outer = new e();
  }
  /**
   * Initialize HMAC context.
   * @param {Buffer} data
   */
  init(e) {
    if (ot(v.isBuffer(e)), e.length > this.size) {
      const w = this.hash, l = new w();
      l.init(...this.x), l.update(e), e = l.final(...this.y), ot(e.length <= this.size);
    }
    const u = v.alloc(this.size);
    for (let w = 0; w < e.length; w++)
      u[w] = e[w] ^ 54;
    for (let w = e.length; w < u.length; w++)
      u[w] = 54;
    this.inner.init(...this.x), this.inner.update(u);
    for (let w = 0; w < e.length; w++)
      u[w] = e[w] ^ 92;
    for (let w = e.length; w < u.length; w++)
      u[w] = 92;
    return this.outer.init(...this.x), this.outer.update(u), this;
  }
  /**
   * Update HMAC context.
   * @param {Buffer} data
   */
  update(e) {
    return this.inner.update(e), this;
  }
  /**
   * Finalize HMAC context.
   * @returns {Buffer}
   */
  final() {
    return this.outer.update(this.inner.final(...this.y)), this.outer.final(...this.y);
  }
}
const be = -1, Ve = v.alloc(8, 0), Sr = v.alloc(64, 0);
Sr[0] = 128;
const Oi = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
class at {
  constructor() {
    this.state = new Uint32Array(8), this.msg = new Uint32Array(64), this.block = v.alloc(64), this.size = be;
  }
  init() {
    return this.state[0] = 1779033703, this.state[1] = 3144134277, this.state[2] = 1013904242, this.state[3] = 2773480762, this.state[4] = 1359893119, this.state[5] = 2600822924, this.state[6] = 528734635, this.state[7] = 1541459225, this.size = 0, this;
  }
  update(e) {
    return ot(v.isBuffer(e)), this._update(e, e.length), this;
  }
  final() {
    return this._final(v.alloc(32));
  }
  _update(e, u) {
    ot(this.size !== be, "Context is not initialized.");
    let w = this.size & 63, l = 0;
    if (this.size += u, w > 0) {
      let E = 64 - w;
      if (E > u && (E = u), e.copy(this.block, w, l, l + E), w += E, u -= E, l += E, w < 64)
        return;
      this._transform(this.block, 0);
    }
    for (; u >= 64; )
      this._transform(e, l), l += 64, u -= 64;
    u > 0 && e.copy(this.block, 0, l, l + u);
  }
  _final(e) {
    ot(this.size !== be, "Context is not initialized.");
    const u = this.size & 63, w = this.size * 8;
    Le(Ve, w * (1 / 4294967296) >>> 0, 0), Le(Ve, w >>> 0, 4), this._update(Sr, 1 + (119 - u & 63)), this._update(Ve, 8);
    for (let l = 0; l < 8; l++)
      Le(e, this.state[l], l * 4), this.state[l] = 0;
    for (let l = 0; l < 64; l++)
      this.msg[l] = 0;
    for (let l = 0; l < 64; l++)
      this.block[l] = 0;
    return this.size = be, e;
  }
  _transform(e, u) {
    const w = this.msg;
    let l = this.state[0], E = this.state[1], a = this.state[2], g = this.state[3], c = this.state[4], p = this.state[5], B = this.state[6], U = this.state[7], F = 0;
    for (; F < 16; F++)
      w[F] = qi(e, u + F * 4);
    for (; F < 64; F++)
      w[F] = Pi(w[F - 2]) + w[F - 7] + Mi(w[F - 15]) + w[F - 16];
    for (F = 0; F < 64; F++) {
      const D = U + Li(c) + zi(c, p, B) + Oi[F] + w[F], T = Vi(l) + $i(l, E, a);
      U = B, B = p, p = c, c = g + D >>> 0, g = a, a = E, E = l, l = D + T >>> 0;
    }
    this.state[0] += l, this.state[1] += E, this.state[2] += a, this.state[3] += g, this.state[4] += c, this.state[5] += p, this.state[6] += B, this.state[7] += U;
  }
  static hash() {
    return new at();
  }
  static hmac() {
    return new Ge(at, 64);
  }
  static digest(e) {
    return at.ctx.init().update(e).final();
  }
  static root(e, u) {
    return ot(v.isBuffer(e) && e.length === 32), ot(v.isBuffer(u) && u.length === 32), at.ctx.init().update(e).update(u).final();
  }
  static multi(e, u, w) {
    const { ctx: l } = at;
    return l.init(), l.update(e), l.update(u), w && l.update(w), l.final();
  }
  static mac(e, u) {
    return at.hmac().init(u).update(e).final();
  }
}
at.native = 0;
at.id = "SHA256";
at.size = 32;
at.bits = 256;
at.blockSize = 64;
at.zero = v.alloc(32, 0);
at.ctx = new at();
function Vi(s) {
  return (s >>> 2 | s << 30) ^ (s >>> 13 | s << 19) ^ (s >>> 22 | s << 10);
}
function Li(s) {
  return (s >>> 6 | s << 26) ^ (s >>> 11 | s << 21) ^ (s >>> 25 | s << 7);
}
function Mi(s) {
  return (s >>> 7 | s << 25) ^ (s >>> 18 | s << 14) ^ s >>> 3;
}
function Pi(s) {
  return (s >>> 17 | s << 15) ^ (s >>> 19 | s << 13) ^ s >>> 10;
}
function zi(s, e, u) {
  return u ^ s & (e ^ u);
}
function $i(s, e, u) {
  return s & e | u & (s | e);
}
function qi(s, e) {
  return s[e++] * 16777216 + s[e++] * 65536 + s[e++] * 256 + s[e];
}
function Le(s, e, u) {
  return s[u++] = e >>> 24, s[u++] = e >>> 16, s[u++] = e >>> 8, s[u++] = e, u;
}
const ye = -1, Me = v.alloc(8, 0), mr = v.alloc(64, 0);
mr[0] = 128;
const Gi = new Uint8Array([
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  7,
  4,
  13,
  1,
  10,
  6,
  15,
  3,
  12,
  0,
  9,
  5,
  2,
  14,
  11,
  8,
  3,
  10,
  14,
  4,
  9,
  15,
  8,
  1,
  2,
  7,
  0,
  6,
  13,
  11,
  5,
  12,
  1,
  9,
  11,
  10,
  0,
  8,
  12,
  4,
  13,
  3,
  7,
  15,
  14,
  5,
  6,
  2,
  4,
  0,
  5,
  9,
  7,
  12,
  2,
  10,
  14,
  1,
  3,
  8,
  11,
  6,
  15,
  13
]), ji = new Uint8Array([
  5,
  14,
  7,
  0,
  9,
  2,
  11,
  4,
  13,
  6,
  15,
  8,
  1,
  10,
  3,
  12,
  6,
  11,
  3,
  7,
  0,
  13,
  5,
  10,
  14,
  15,
  8,
  12,
  4,
  9,
  1,
  2,
  15,
  5,
  1,
  3,
  7,
  14,
  6,
  9,
  11,
  8,
  12,
  2,
  10,
  0,
  4,
  13,
  8,
  6,
  4,
  1,
  3,
  11,
  15,
  0,
  5,
  12,
  2,
  13,
  9,
  7,
  10,
  14,
  12,
  15,
  10,
  4,
  1,
  5,
  8,
  7,
  6,
  2,
  13,
  14,
  0,
  3,
  9,
  11
]), Hi = new Uint8Array([
  11,
  14,
  15,
  12,
  5,
  8,
  7,
  9,
  11,
  13,
  14,
  15,
  6,
  7,
  9,
  8,
  7,
  6,
  8,
  13,
  11,
  9,
  7,
  15,
  7,
  12,
  15,
  9,
  11,
  7,
  13,
  12,
  11,
  13,
  6,
  7,
  14,
  9,
  13,
  15,
  14,
  8,
  13,
  6,
  5,
  12,
  7,
  5,
  11,
  12,
  14,
  15,
  14,
  15,
  9,
  8,
  9,
  14,
  5,
  6,
  8,
  6,
  5,
  12,
  9,
  15,
  5,
  11,
  6,
  8,
  13,
  12,
  5,
  12,
  13,
  14,
  11,
  8,
  5,
  6
]), Wi = new Uint8Array([
  8,
  9,
  9,
  11,
  13,
  15,
  15,
  5,
  7,
  7,
  8,
  11,
  14,
  14,
  12,
  6,
  9,
  13,
  15,
  7,
  12,
  8,
  9,
  11,
  7,
  7,
  12,
  7,
  6,
  15,
  13,
  11,
  9,
  7,
  15,
  11,
  8,
  6,
  6,
  14,
  12,
  13,
  5,
  14,
  13,
  13,
  7,
  5,
  15,
  5,
  8,
  11,
  14,
  14,
  6,
  14,
  6,
  9,
  12,
  9,
  12,
  5,
  15,
  8,
  8,
  5,
  12,
  9,
  12,
  5,
  14,
  6,
  8,
  13,
  6,
  5,
  15,
  13,
  11,
  11
]);
class ft {
  constructor() {
    this.state = new Uint32Array(5), this.msg = new Uint32Array(16), this.block = v.alloc(64), this.size = ye;
  }
  init() {
    return this.state[0] = 1732584193, this.state[1] = 4023233417, this.state[2] = 2562383102, this.state[3] = 271733878, this.state[4] = 3285377520, this.size = 0, this;
  }
  update(e) {
    return ot(v.isBuffer(e)), this._update(e, e.length), this;
  }
  final() {
    return this._final(v.alloc(20));
  }
  _update(e, u) {
    ot(this.size !== ye, "Context is not initialized.");
    let w = this.size & 63, l = 0;
    if (this.size += u, w > 0) {
      let E = 64 - w;
      if (E > u && (E = u), e.copy(this.block, w, l, l + E), w += E, u -= E, l += E, w < 64)
        return;
      this._transform(this.block, 0);
    }
    for (; u >= 64; )
      this._transform(e, l), l += 64, u -= 64;
    u > 0 && e.copy(this.block, 0, l, l + u);
  }
  _final(e) {
    ot(this.size !== ye, "Context is not initialized.");
    const u = this.size & 63, w = this.size * 8;
    Pe(Me, w >>> 0, 0), Pe(Me, w * (1 / 4294967296) >>> 0, 4), this._update(mr, 1 + (119 - u & 63)), this._update(Me, 8);
    for (let l = 0; l < 5; l++)
      Pe(e, this.state[l], l * 4), this.state[l] = 0;
    for (let l = 0; l < 16; l++)
      this.msg[l] = 0;
    for (let l = 0; l < 64; l++)
      this.block[l] = 0;
    return this.size = ye, e;
  }
  _transform(e, u) {
    const w = this.msg;
    let l = this.state[0], E = this.state[1], a = this.state[2], g = this.state[3], c = this.state[4], p = l, B = E, U = a, F = g, D = c;
    for (let A = 0; A < 16; A++)
      w[A] = Ji(e, u + A * 4);
    for (let A = 0; A < 80; A++) {
      let _ = l + pr(A, E, a, g) + w[Gi[A]] + Xi(A), O = ke(_, Hi[A]), V = O + c;
      l = c, c = g, g = ke(a, 10), a = E, E = V, _ = p + pr(79 - A, B, U, F) + w[ji[A]] + Yi(A), O = ke(_, Wi[A]), V = O + D, p = D, D = F, F = ke(U, 10), U = B, B = V;
    }
    const T = this.state[1] + a + F;
    this.state[1] = this.state[2] + g + D, this.state[2] = this.state[3] + c + p, this.state[3] = this.state[4] + l + B, this.state[4] = this.state[0] + E + U, this.state[0] = T;
  }
  static hash() {
    return new ft();
  }
  static hmac() {
    return new Ge(ft, 64);
  }
  static digest(e) {
    return ft.ctx.init().update(e).final();
  }
  static root(e, u) {
    return ot(v.isBuffer(e) && e.length === 20), ot(v.isBuffer(u) && u.length === 20), ft.ctx.init().update(e).update(u).final();
  }
  static multi(e, u, w) {
    const { ctx: l } = ft;
    return l.init(), l.update(e), l.update(u), w && l.update(w), l.final();
  }
  static mac(e, u) {
    return ft.hmac().init(u).update(e).final();
  }
}
ft.native = 0;
ft.id = "RIPEMD160";
ft.size = 20;
ft.bits = 160;
ft.blockSize = 64;
ft.zero = v.alloc(20, 0);
ft.ctx = new ft();
function ke(s, e) {
  return s << e | s >>> 32 - e;
}
function pr(s, e, u, w) {
  return s <= 15 ? e ^ u ^ w : s <= 31 ? e & u | ~e & w : s <= 47 ? (e | ~u) ^ w : s <= 63 ? e & w | u & ~w : e ^ (u | ~w);
}
function Xi(s) {
  return s <= 15 ? 0 : s <= 31 ? 1518500249 : s <= 47 ? 1859775393 : s <= 63 ? 2400959708 : 2840853838;
}
function Yi(s) {
  return s <= 15 ? 1352829926 : s <= 31 ? 1548603684 : s <= 47 ? 1836072691 : s <= 63 ? 2053994217 : 0;
}
function Ji(s, e) {
  return s[e++] + s[e++] * 256 + s[e++] * 65536 + s[e] * 16777216;
}
function Pe(s, e, u) {
  return s[u++] = e, e >>>= 8, s[u++] = e, e >>>= 8, s[u++] = e, e >>>= 8, s[u++] = e, u;
}
const ze = new ft();
class lt {
  constructor() {
    this.ctx = new at();
  }
  init() {
    return this.ctx.init(), this;
  }
  update(e) {
    return this.ctx.update(e), this;
  }
  final() {
    const e = v.alloc(32);
    return this.ctx._final(e), ze.init(), ze.update(e), ze._final(e), e.slice(0, 20);
  }
  static hash() {
    return new lt();
  }
  static hmac() {
    return new Ge(lt, 64);
  }
  static digest(e) {
    return lt.ctx.init().update(e).final();
  }
  static root(e, u) {
    return ot(v.isBuffer(e) && e.length === 20), ot(v.isBuffer(u) && u.length === 20), lt.ctx.init().update(e).update(u).final();
  }
  static multi(e, u, w) {
    const { ctx: l } = lt;
    return l.init(), l.update(e), l.update(u), w && l.update(w), l.final();
  }
  static mac(e, u) {
    return lt.hmac().init(u).update(e).final();
  }
}
lt.native = 0;
lt.id = "HASH160";
lt.size = 20;
lt.bits = 160;
lt.blockSize = 64;
lt.zero = v.alloc(20, 0);
lt.ctx = new lt();
function Zi(s, e) {
  let u, w;
  const l = s.outputs[1].slp?.type || "BURN";
  if (l == "MINT") {
    u = s.inputs[0].script;
    const P = v.from(u, "hex");
    w = Ki(P);
  }
  const a = s.inputs.map((P, G) => ({
    ...P,
    index: G
  })).filter((P) => P.coin.slp?.tokenId === e), g = a.map((P) => {
    const G = Pt(s.slpToken?.decimals ?? 4, Number(P.coin.slp.value));
    return {
      index: P.index,
      address: P.coin.address,
      value: G,
      tokenId: P.coin.slp.tokenId
    };
  }), c = a.reduce(
    (P, G) => P.plus(st(G.coin.slp.value)),
    st(0)
  ), p = s.outputs.filter((P) => P.slp?.tokenId === e), B = p.map((P) => {
    const G = Pt(s.slpToken?.decimals ?? 4, Number(P.slp.value));
    return {
      index: P.slp.vout,
      address: P.address,
      value: G,
      tokenId: P.slp.tokenId,
      type: P.slp.type
    };
  }), U = p.reduce(
    (P, G) => P.plus(st(G.slp.value)),
    st(0)
  ), F = c.minus(U), D = F.gt(0) ? F : st(0);
  let T = st(0);
  w && (T = U);
  let A = st(0);
  l === "SEND" && (A = B.filter((G) => G.type === "SEND").reduce((G, Y) => G.plus(st(Y.value.raw)), st(0)));
  const _ = Pt(s.slpToken?.decimals ?? 4, T.toNumber()), O = Pt(s.slpToken?.decimals ?? 4, D.toNumber()), it = {
    sent: Pt(s.slpToken?.decimals ?? 4, A.toNumber()),
    minted: _,
    burned: O
  }, J = {
    ...s,
    tokenOutput: it,
    type: l,
    parsedInputs: g,
    parsedOutputs: B
  };
  return l == "MINT" && (J.sigScript = u, J.parsedSigScript = w), J;
}
function Ki(s) {
  const e = Ue.read(s), u = e.readU8();
  e.readBytes(u);
  const w = e.readU8(), l = e.readBytes(w), E = Qi(l);
  e.readU8(), e.readU16(), e.readU32(), e.readBytes(32), e.readBytes(32), e.readBytes(32), e.readU32();
  const a = e.readU8();
  e.readBytes(a), e.readU64(), e.readU32(), e.readBytes(32), e.readU32(), e.readU32();
  const g = e.readU8();
  let c;
  g === 76 ? c = e.readU8() : c = e.readU16();
  const p = e.readBytes(c), B = Ue.read(p), U = B.readU8(), F = B.readBytes(U), D = F.toString("hex"), T = F.toString("base64"), _ = B.readBytes(6).toString();
  B.readBytes(20);
  const V = B.readHash().reverse().toString("hex"), it = B.readU32(), J = B.readBytes(B.getSize() - B.offset), P = J.toString("hex"), G = Ue.read(J), Y = [];
  for (; G.getSize() > G.offset; ) {
    const M = G.readI64(), Z = G.readVarBytes().toString("hex");
    Y.push({ value: M, script: Z });
  }
  e.readU8();
  const et = e.readU16(), wt = e.readBytes(et), mt = v.concat([wt, p]).toString("base64"), Ut = Ue.read(wt), R = Ut.readBytes(33).toString("hex");
  let N = [];
  for (let M = 0; M < 7; M++) {
    const nt = Ut.readBytes(1).toString("hex"), Z = Ut.readBytes(32).toString("hex");
    N.push({ order: nt, hash: Z });
  }
  return e.readU8(), e.readVarBytes(), {
    authcode: mt,
    authpubkey: R,
    minteraddress: E,
    merkleproof: N,
    mintid: _,
    stamptxid: V,
    stampvout: it,
    signaturehex: D,
    signatureb64: T,
    outputs: Y,
    rawoutputs: P
  };
}
function Qi(s) {
  const e = lt.digest(s);
  return Ri.encodeCashAddress("ecash", "p2pkh", e);
}
function Pt(s, e) {
  const u = st(e), w = st(10).pow(s), l = u.div(w);
  return {
    raw: u.toNumber(),
    formatted: l.toNumber()
  };
}
function en(s, e, u) {
  const w = [];
  for (const l of e) {
    const E = Zi(l, u), g = E.parsedInputs.filter((T) => T.address === s).reduce((T, A) => T.plus(st(A.value.raw)), st(0)), U = +E.parsedOutputs.filter((T) => T.address === s).reduce((T, A) => T.plus(st(A.value.raw)), st(0)).minus(g).toNumber(), F = Pt(l.slpToken?.decimals ?? 4, U), D = {
      ...E,
      tokenDelta: F
    };
    w.push(D);
  }
  return w;
}
function rn(s, e) {
  let u = st(0), w = st(0);
  for (const U of s)
    if (U.slp) {
      if (U.slp.tokenId === e) {
        const D = st(U.slp.value);
        w = w.plus(D);
      }
    } else {
      const F = st(U.value);
      u = u.plus(F);
    }
  const l = u.toNumber(), E = w.toNumber(), g = Pt(2, l), p = Pt(4, E);
  return {
    ecash: g,
    token: p
  };
}
export {
  rn as getBalances,
  en as parseAddressTxs,
  Zi as parseTx,
  Pt as parseValue
};
