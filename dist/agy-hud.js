#!/usr/bin/env node
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/ansi-regex/index.js
var require_ansi_regex = __commonJS({
  "node_modules/ansi-regex/index.js"(exports2, module2) {
    "use strict";
    module2.exports = ({ onlyFirst = false } = {}) => {
      const pattern = [
        "[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?\\u0007)",
        "(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PR-TZcf-ntqry=><~]))"
      ].join("|");
      return new RegExp(pattern, onlyFirst ? void 0 : "g");
    };
  }
});

// node_modules/strip-ansi/index.js
var require_strip_ansi = __commonJS({
  "node_modules/strip-ansi/index.js"(exports2, module2) {
    "use strict";
    var ansiRegex = require_ansi_regex();
    module2.exports = (string) => typeof string === "string" ? string.replace(ansiRegex(), "") : string;
  }
});

// node_modules/is-fullwidth-code-point/index.js
var require_is_fullwidth_code_point = __commonJS({
  "node_modules/is-fullwidth-code-point/index.js"(exports2, module2) {
    "use strict";
    var isFullwidthCodePoint = (codePoint) => {
      if (Number.isNaN(codePoint)) {
        return false;
      }
      if (codePoint >= 4352 && (codePoint <= 4447 || // Hangul Jamo
      codePoint === 9001 || // LEFT-POINTING ANGLE BRACKET
      codePoint === 9002 || // RIGHT-POINTING ANGLE BRACKET
      // CJK Radicals Supplement .. Enclosed CJK Letters and Months
      11904 <= codePoint && codePoint <= 12871 && codePoint !== 12351 || // Enclosed CJK Letters and Months .. CJK Unified Ideographs Extension A
      12880 <= codePoint && codePoint <= 19903 || // CJK Unified Ideographs .. Yi Radicals
      19968 <= codePoint && codePoint <= 42182 || // Hangul Jamo Extended-A
      43360 <= codePoint && codePoint <= 43388 || // Hangul Syllables
      44032 <= codePoint && codePoint <= 55203 || // CJK Compatibility Ideographs
      63744 <= codePoint && codePoint <= 64255 || // Vertical Forms
      65040 <= codePoint && codePoint <= 65049 || // CJK Compatibility Forms .. Small Form Variants
      65072 <= codePoint && codePoint <= 65131 || // Halfwidth and Fullwidth Forms
      65281 <= codePoint && codePoint <= 65376 || 65504 <= codePoint && codePoint <= 65510 || // Kana Supplement
      110592 <= codePoint && codePoint <= 110593 || // Enclosed Ideographic Supplement
      127488 <= codePoint && codePoint <= 127569 || // CJK Unified Ideographs Extension B .. Tertiary Ideographic Plane
      131072 <= codePoint && codePoint <= 262141)) {
        return true;
      }
      return false;
    };
    module2.exports = isFullwidthCodePoint;
    module2.exports.default = isFullwidthCodePoint;
  }
});

// node_modules/string-width/node_modules/emoji-regex/index.js
var require_emoji_regex = __commonJS({
  "node_modules/string-width/node_modules/emoji-regex/index.js"(exports2, module2) {
    "use strict";
    module2.exports = function() {
      return /\uD83C\uDFF4\uDB40\uDC67\uDB40\uDC62(?:\uDB40\uDC65\uDB40\uDC6E\uDB40\uDC67|\uDB40\uDC73\uDB40\uDC63\uDB40\uDC74|\uDB40\uDC77\uDB40\uDC6C\uDB40\uDC73)\uDB40\uDC7F|\uD83D\uDC68(?:\uD83C\uDFFC\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68\uD83C\uDFFB|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFF\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFE])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFE\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFD])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFD\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFC])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?\uD83D\uDC68|(?:\uD83D[\uDC68\uDC69])\u200D(?:\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67]))|\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|(?:\uD83D[\uDC68\uDC69])\u200D(?:\uD83D[\uDC66\uDC67])|[\u2695\u2696\u2708]\uFE0F|\uD83D[\uDC66\uDC67]|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|(?:\uD83C\uDFFB\u200D[\u2695\u2696\u2708]|\uD83C\uDFFF\u200D[\u2695\u2696\u2708]|\uD83C\uDFFE\u200D[\u2695\u2696\u2708]|\uD83C\uDFFD\u200D[\u2695\u2696\u2708]|\uD83C\uDFFC\u200D[\u2695\u2696\u2708])\uFE0F|\uD83C\uDFFB\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C[\uDFFB-\uDFFF])|(?:\uD83E\uDDD1\uD83C\uDFFB\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFC\u200D\uD83E\uDD1D\u200D\uD83D\uDC69)\uD83C\uDFFB|\uD83E\uDDD1(?:\uD83C\uDFFF\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1(?:\uD83C[\uDFFB-\uDFFF])|\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1)|(?:\uD83E\uDDD1\uD83C\uDFFE\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFF\u200D\uD83E\uDD1D\u200D(?:\uD83D[\uDC68\uDC69]))(?:\uD83C[\uDFFB-\uDFFE])|(?:\uD83E\uDDD1\uD83C\uDFFC\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFD\u200D\uD83E\uDD1D\u200D\uD83D\uDC69)(?:\uD83C[\uDFFB\uDFFC])|\uD83D\uDC69(?:\uD83C\uDFFE\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFD\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFC\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFD-\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFB\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFC-\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFD\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFF\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD]))|\uD83D\uDC69\u200D\uD83D\uDC69\u200D(?:\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67]))|(?:\uD83E\uDDD1\uD83C\uDFFD\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFE\u200D\uD83E\uDD1D\u200D\uD83D\uDC69)(?:\uD83C[\uDFFB-\uDFFD])|\uD83D\uDC69\u200D\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC69\u200D\uD83D\uDC69\u200D(?:\uD83D[\uDC66\uDC67])|(?:\uD83D\uDC41\uFE0F\u200D\uD83D\uDDE8|\uD83D\uDC69(?:\uD83C\uDFFF\u200D[\u2695\u2696\u2708]|\uD83C\uDFFE\u200D[\u2695\u2696\u2708]|\uD83C\uDFFC\u200D[\u2695\u2696\u2708]|\uD83C\uDFFB\u200D[\u2695\u2696\u2708]|\uD83C\uDFFD\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708])|(?:(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)\uFE0F|\uD83D\uDC6F|\uD83E[\uDD3C\uDDDE\uDDDF])\u200D[\u2640\u2642]|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642]|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD6-\uDDDD])(?:(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642]|\u200D[\u2640\u2642])|\uD83C\uDFF4\u200D\u2620)\uFE0F|\uD83D\uDC69\u200D\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C\uDFF3\uFE0F\u200D\uD83C\uDF08|\uD83D\uDC15\u200D\uD83E\uDDBA|\uD83D\uDC69\u200D\uD83D\uDC66|\uD83D\uDC69\u200D\uD83D\uDC67|\uD83C\uDDFD\uD83C\uDDF0|\uD83C\uDDF4\uD83C\uDDF2|\uD83C\uDDF6\uD83C\uDDE6|[#\*0-9]\uFE0F\u20E3|\uD83C\uDDE7(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEF\uDDF1-\uDDF4\uDDF6-\uDDF9\uDDFB\uDDFC\uDDFE\uDDFF])|\uD83C\uDDF9(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDED\uDDEF-\uDDF4\uDDF7\uDDF9\uDDFB\uDDFC\uDDFF])|\uD83C\uDDEA(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDED\uDDF7-\uDDFA])|\uD83E\uDDD1(?:\uD83C[\uDFFB-\uDFFF])|\uD83C\uDDF7(?:\uD83C[\uDDEA\uDDF4\uDDF8\uDDFA\uDDFC])|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])|\uD83C\uDDF2(?:\uD83C[\uDDE6\uDDE8-\uDDED\uDDF0-\uDDFF])|\uD83C\uDDE6(?:\uD83C[\uDDE8-\uDDEC\uDDEE\uDDF1\uDDF2\uDDF4\uDDF6-\uDDFA\uDDFC\uDDFD\uDDFF])|\uD83C\uDDF0(?:\uD83C[\uDDEA\uDDEC-\uDDEE\uDDF2\uDDF3\uDDF5\uDDF7\uDDFC\uDDFE\uDDFF])|\uD83C\uDDED(?:\uD83C[\uDDF0\uDDF2\uDDF3\uDDF7\uDDF9\uDDFA])|\uD83C\uDDE9(?:\uD83C[\uDDEA\uDDEC\uDDEF\uDDF0\uDDF2\uDDF4\uDDFF])|\uD83C\uDDFE(?:\uD83C[\uDDEA\uDDF9])|\uD83C\uDDEC(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEE\uDDF1-\uDDF3\uDDF5-\uDDFA\uDDFC\uDDFE])|\uD83C\uDDF8(?:\uD83C[\uDDE6-\uDDEA\uDDEC-\uDDF4\uDDF7-\uDDF9\uDDFB\uDDFD-\uDDFF])|\uD83C\uDDEB(?:\uD83C[\uDDEE-\uDDF0\uDDF2\uDDF4\uDDF7])|\uD83C\uDDF5(?:\uD83C[\uDDE6\uDDEA-\uDDED\uDDF0-\uDDF3\uDDF7-\uDDF9\uDDFC\uDDFE])|\uD83C\uDDFB(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDEE\uDDF3\uDDFA])|\uD83C\uDDF3(?:\uD83C[\uDDE6\uDDE8\uDDEA-\uDDEC\uDDEE\uDDF1\uDDF4\uDDF5\uDDF7\uDDFA\uDDFF])|\uD83C\uDDE8(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDEE\uDDF0-\uDDF5\uDDF7\uDDFA-\uDDFF])|\uD83C\uDDF1(?:\uD83C[\uDDE6-\uDDE8\uDDEE\uDDF0\uDDF7-\uDDFB\uDDFE])|\uD83C\uDDFF(?:\uD83C[\uDDE6\uDDF2\uDDFC])|\uD83C\uDDFC(?:\uD83C[\uDDEB\uDDF8])|\uD83C\uDDFA(?:\uD83C[\uDDE6\uDDEC\uDDF2\uDDF3\uDDF8\uDDFE\uDDFF])|\uD83C\uDDEE(?:\uD83C[\uDDE8-\uDDEA\uDDF1-\uDDF4\uDDF6-\uDDF9])|\uD83C\uDDEF(?:\uD83C[\uDDEA\uDDF2\uDDF4\uDDF5])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u270A-\u270D]|\uD83C[\uDF85\uDFC2\uDFC7]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC6B-\uDC6D\uDC70\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDCAA\uDD74\uDD7A\uDD90\uDD95\uDD96\uDE4C\uDE4F\uDEC0\uDECC]|\uD83E[\uDD0F\uDD18-\uDD1C\uDD1E\uDD1F\uDD30-\uDD36\uDDB5\uDDB6\uDDBB\uDDD2-\uDDD5])(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u231A\u231B\u23E9-\u23EC\u23F0\u23F3\u25FD\u25FE\u2614\u2615\u2648-\u2653\u267F\u2693\u26A1\u26AA\u26AB\u26BD\u26BE\u26C4\u26C5\u26CE\u26D4\u26EA\u26F2\u26F3\u26F5\u26FA\u26FD\u2705\u270A\u270B\u2728\u274C\u274E\u2753-\u2755\u2757\u2795-\u2797\u27B0\u27BF\u2B1B\u2B1C\u2B50\u2B55]|\uD83C[\uDC04\uDCCF\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF7C\uDF7E-\uDF93\uDFA0-\uDFCA\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF4\uDFF8-\uDFFF]|\uD83D[\uDC00-\uDC3E\uDC40\uDC42-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDD7A\uDD95\uDD96\uDDA4\uDDFB-\uDE4F\uDE80-\uDEC5\uDECC\uDED0-\uDED2\uDED5\uDEEB\uDEEC\uDEF4-\uDEFA\uDFE0-\uDFEB]|\uD83E[\uDD0D-\uDD3A\uDD3C-\uDD45\uDD47-\uDD71\uDD73-\uDD76\uDD7A-\uDDA2\uDDA5-\uDDAA\uDDAE-\uDDCA\uDDCD-\uDDFF\uDE70-\uDE73\uDE78-\uDE7A\uDE80-\uDE82\uDE90-\uDE95])|(?:[#\*0-9\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDCCF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE02\uDE1A\uDE2F\uDE32-\uDE3A\uDE50\uDE51\uDF00-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFF]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDED5\uDEE0-\uDEE5\uDEE9\uDEEB\uDEEC\uDEF0\uDEF3-\uDEFA\uDFE0-\uDFEB]|\uD83E[\uDD0D-\uDD3A\uDD3C-\uDD45\uDD47-\uDD71\uDD73-\uDD76\uDD7A-\uDDA2\uDDA5-\uDDAA\uDDAE-\uDDCA\uDDCD-\uDDFF\uDE70-\uDE73\uDE78-\uDE7A\uDE80-\uDE82\uDE90-\uDE95])\uFE0F|(?:[\u261D\u26F9\u270A-\u270D]|\uD83C[\uDF85\uDFC2-\uDFC4\uDFC7\uDFCA-\uDFCC]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66-\uDC78\uDC7C\uDC81-\uDC83\uDC85-\uDC87\uDC8F\uDC91\uDCAA\uDD74\uDD75\uDD7A\uDD90\uDD95\uDD96\uDE45-\uDE47\uDE4B-\uDE4F\uDEA3\uDEB4-\uDEB6\uDEC0\uDECC]|\uD83E[\uDD0F\uDD18-\uDD1F\uDD26\uDD30-\uDD39\uDD3C-\uDD3E\uDDB5\uDDB6\uDDB8\uDDB9\uDDBB\uDDCD-\uDDCF\uDDD1-\uDDDD])/g;
    };
  }
});

// node_modules/string-width/index.js
var require_string_width = __commonJS({
  "node_modules/string-width/index.js"(exports2, module2) {
    "use strict";
    var stripAnsi2 = require_strip_ansi();
    var isFullwidthCodePoint = require_is_fullwidth_code_point();
    var emojiRegex2 = require_emoji_regex();
    var stringWidth2 = (string) => {
      if (typeof string !== "string" || string.length === 0) {
        return 0;
      }
      string = stripAnsi2(string);
      if (string.length === 0) {
        return 0;
      }
      string = string.replace(emojiRegex2(), "  ");
      let width = 0;
      for (let i = 0; i < string.length; i++) {
        const code = string.codePointAt(i);
        if (code <= 31 || code >= 127 && code <= 159) {
          continue;
        }
        if (code >= 768 && code <= 879) {
          continue;
        }
        if (code > 65535) {
          i++;
        }
        width += isFullwidthCodePoint(code) ? 2 : 1;
      }
      return width;
    };
    module2.exports = stringWidth2;
    module2.exports.default = stringWidth2;
  }
});

// node_modules/emoji-regex/index.js
var require_emoji_regex2 = __commonJS({
  "node_modules/emoji-regex/index.js"(exports2, module2) {
    module2.exports = () => {
      return /[#*0-9]\uFE0F?\u20E3|[\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23ED-\u23EF\u23F1\u23F2\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB\u25FC\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692\u2694-\u2697\u2699\u269B\u269C\u26A0\u26A7\u26AA\u26B0\u26B1\u26BD\u26BE\u26C4\u26C8\u26CF\u26D1\u26E9\u26F0-\u26F5\u26F7\u26F8\u26FA\u2702\u2708\u2709\u270F\u2712\u2714\u2716\u271D\u2721\u2733\u2734\u2744\u2747\u2757\u2763\u27A1\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B55\u3030\u303D\u3297\u3299]\uFE0F?|[\u261D\u270C\u270D](?:\uD83C[\uDFFB-\uDFFF]|\uFE0F)?|[\u270A\u270B](?:\uD83C[\uDFFB-\uDFFF])?|[\u23E9-\u23EC\u23F0\u23F3\u25FD\u2693\u26A1\u26AB\u26C5\u26CE\u26D4\u26EA\u26FD\u2705\u2728\u274C\u274E\u2753-\u2755\u2795-\u2797\u27B0\u27BF\u2B50]|\u26D3\uFE0F?(?:\u200D\uD83D\uDCA5)?|\u26F9(?:\uD83C[\uDFFB-\uDFFF]|\uFE0F)?(?:\u200D[\u2640\u2642]\uFE0F?)?|\u2764\uFE0F?(?:\u200D(?:\uD83D\uDD25|\uD83E\uDE79))?|\uD83C(?:[\uDC04\uDD70\uDD71\uDD7E\uDD7F\uDE02\uDE37\uDF21\uDF24-\uDF2C\uDF36\uDF7D\uDF96\uDF97\uDF99-\uDF9B\uDF9E\uDF9F\uDFCD\uDFCE\uDFD4-\uDFDF\uDFF5\uDFF7]\uFE0F?|[\uDF85\uDFC2\uDFC7](?:\uD83C[\uDFFB-\uDFFF])?|[\uDFC4\uDFCA](?:\uD83C[\uDFFB-\uDFFF])?(?:\u200D[\u2640\u2642]\uFE0F?)?|[\uDFCB\uDFCC](?:\uD83C[\uDFFB-\uDFFF]|\uFE0F)?(?:\u200D[\u2640\u2642]\uFE0F?)?|[\uDCCF\uDD8E\uDD91-\uDD9A\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF43\uDF45-\uDF4A\uDF4C-\uDF7C\uDF7E-\uDF84\uDF86-\uDF93\uDFA0-\uDFC1\uDFC5\uDFC6\uDFC8\uDFC9\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF8-\uDFFF]|\uDDE6\uD83C[\uDDE8-\uDDEC\uDDEE\uDDF1\uDDF2\uDDF4\uDDF6-\uDDFA\uDDFC\uDDFD\uDDFF]|\uDDE7\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEF\uDDF1-\uDDF4\uDDF6-\uDDF9\uDDFB\uDDFC\uDDFE\uDDFF]|\uDDE8\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDEE\uDDF0-\uDDF7\uDDFA-\uDDFF]|\uDDE9\uD83C[\uDDEA\uDDEC\uDDEF\uDDF0\uDDF2\uDDF4\uDDFF]|\uDDEA\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDED\uDDF7-\uDDFA]|\uDDEB\uD83C[\uDDEE-\uDDF0\uDDF2\uDDF4\uDDF7]|\uDDEC\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEE\uDDF1-\uDDF3\uDDF5-\uDDFA\uDDFC\uDDFE]|\uDDED\uD83C[\uDDF0\uDDF2\uDDF3\uDDF7\uDDF9\uDDFA]|\uDDEE\uD83C[\uDDE8-\uDDEA\uDDF1-\uDDF4\uDDF6-\uDDF9]|\uDDEF\uD83C[\uDDEA\uDDF2\uDDF4\uDDF5]|\uDDF0\uD83C[\uDDEA\uDDEC-\uDDEE\uDDF2\uDDF3\uDDF5\uDDF7\uDDFC\uDDFE\uDDFF]|\uDDF1\uD83C[\uDDE6-\uDDE8\uDDEE\uDDF0\uDDF7-\uDDFB\uDDFE]|\uDDF2\uD83C[\uDDE6\uDDE8-\uDDED\uDDF0-\uDDFF]|\uDDF3\uD83C[\uDDE6\uDDE8\uDDEA-\uDDEC\uDDEE\uDDF1\uDDF4\uDDF5\uDDF7\uDDFA\uDDFF]|\uDDF4\uD83C\uDDF2|\uDDF5\uD83C[\uDDE6\uDDEA-\uDDED\uDDF0-\uDDF3\uDDF7-\uDDF9\uDDFC\uDDFE]|\uDDF6\uD83C\uDDE6|\uDDF7\uD83C[\uDDEA\uDDF4\uDDF8\uDDFA\uDDFC]|\uDDF8\uD83C[\uDDE6-\uDDEA\uDDEC-\uDDF4\uDDF7-\uDDF9\uDDFB\uDDFD-\uDDFF]|\uDDF9\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDED\uDDEF-\uDDF4\uDDF7\uDDF9\uDDFB\uDDFC\uDDFF]|\uDDFA\uD83C[\uDDE6\uDDEC\uDDF2\uDDF3\uDDF8\uDDFE\uDDFF]|\uDDFB\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDEE\uDDF3\uDDFA]|\uDDFC\uD83C[\uDDEB\uDDF8]|\uDDFD\uD83C\uDDF0|\uDDFE\uD83C[\uDDEA\uDDF9]|\uDDFF\uD83C[\uDDE6\uDDF2\uDDFC]|\uDF44(?:\u200D\uD83D\uDFEB)?|\uDF4B(?:\u200D\uD83D\uDFE9)?|\uDFC3(?:\uD83C[\uDFFB-\uDFFF])?(?:\u200D(?:[\u2640\u2642]\uFE0F?(?:\u200D\u27A1\uFE0F?)?|\u27A1\uFE0F?))?|\uDFF3\uFE0F?(?:\u200D(?:\u26A7\uFE0F?|\uD83C\uDF08))?|\uDFF4(?:\u200D\u2620\uFE0F?|\uDB40\uDC67\uDB40\uDC62\uDB40(?:\uDC65\uDB40\uDC6E\uDB40\uDC67|\uDC73\uDB40\uDC63\uDB40\uDC74|\uDC77\uDB40\uDC6C\uDB40\uDC73)\uDB40\uDC7F)?)|\uD83D(?:[\uDC3F\uDCFD\uDD49\uDD4A\uDD6F\uDD70\uDD73\uDD76-\uDD79\uDD87\uDD8A-\uDD8D\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA\uDECB\uDECD-\uDECF\uDEE0-\uDEE5\uDEE9\uDEF0\uDEF3]\uFE0F?|[\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC6B-\uDC6D\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDC8F\uDC91\uDCAA\uDD7A\uDD95\uDD96\uDE4C\uDE4F\uDEC0\uDECC](?:\uD83C[\uDFFB-\uDFFF])?|[\uDC6E-\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4\uDEB5](?:\uD83C[\uDFFB-\uDFFF])?(?:\u200D[\u2640\u2642]\uFE0F?)?|[\uDD74\uDD90](?:\uD83C[\uDFFB-\uDFFF]|\uFE0F)?|[\uDC00-\uDC07\uDC09-\uDC14\uDC16-\uDC25\uDC27-\uDC3A\uDC3C-\uDC3E\uDC40\uDC44\uDC45\uDC51-\uDC65\uDC6A\uDC79-\uDC7B\uDC7D-\uDC80\uDC84\uDC88-\uDC8E\uDC90\uDC92-\uDCA9\uDCAB-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDDA4\uDDFB-\uDE2D\uDE2F-\uDE34\uDE37-\uDE41\uDE43\uDE44\uDE48-\uDE4A\uDE80-\uDEA2\uDEA4-\uDEB3\uDEB7-\uDEBF\uDEC1-\uDEC5\uDED0-\uDED2\uDED5-\uDED8\uDEDC-\uDEDF\uDEEB\uDEEC\uDEF4-\uDEFC\uDFE0-\uDFEB\uDFF0]|\uDC08(?:\u200D\u2B1B)?|\uDC15(?:\u200D\uD83E\uDDBA)?|\uDC26(?:\u200D(?:\u2B1B|\uD83D\uDD25))?|\uDC3B(?:\u200D\u2744\uFE0F?)?|\uDC41\uFE0F?(?:\u200D\uD83D\uDDE8\uFE0F?)?|\uDC68(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?\uDC68|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDC68\uDC69]\u200D\uD83D(?:\uDC66(?:\u200D\uD83D\uDC66)?|\uDC67(?:\u200D\uD83D[\uDC66\uDC67])?)|[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC66(?:\u200D\uD83D\uDC66)?|\uDC67(?:\u200D\uD83D[\uDC66\uDC67])?)|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]))|\uD83C(?:\uDFFB(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?\uDC68\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC30\u200D\uD83D\uDC68\uD83C[\uDFFC-\uDFFF])|\uD83E(?:[\uDD1D\uDEEF]\u200D\uD83D\uDC68\uD83C[\uDFFC-\uDFFF]|[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3])))?|\uDFFC(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?\uDC68\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC30\u200D\uD83D\uDC68\uD83C[\uDFFB\uDFFD-\uDFFF])|\uD83E(?:[\uDD1D\uDEEF]\u200D\uD83D\uDC68\uD83C[\uDFFB\uDFFD-\uDFFF]|[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3])))?|\uDFFD(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?\uDC68\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC30\u200D\uD83D\uDC68\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])|\uD83E(?:[\uDD1D\uDEEF]\u200D\uD83D\uDC68\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF]|[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3])))?|\uDFFE(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?\uDC68\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC30\u200D\uD83D\uDC68\uD83C[\uDFFB-\uDFFD\uDFFF])|\uD83E(?:[\uDD1D\uDEEF]\u200D\uD83D\uDC68\uD83C[\uDFFB-\uDFFD\uDFFF]|[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3])))?|\uDFFF(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?\uDC68\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC30\u200D\uD83D\uDC68\uD83C[\uDFFB-\uDFFE])|\uD83E(?:[\uDD1D\uDEEF]\u200D\uD83D\uDC68\uD83C[\uDFFB-\uDFFE]|[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3])))?))?|\uDC69(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:\uDC8B\u200D\uD83D)?[\uDC68\uDC69]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC66(?:\u200D\uD83D\uDC66)?|\uDC67(?:\u200D\uD83D[\uDC66\uDC67])?|\uDC69\u200D\uD83D(?:\uDC66(?:\u200D\uD83D\uDC66)?|\uDC67(?:\u200D\uD83D[\uDC66\uDC67])?))|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]))|\uD83C(?:\uDFFB(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:[\uDC68\uDC69]|\uDC8B\u200D\uD83D[\uDC68\uDC69])\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC30\u200D\uD83D\uDC69\uD83C[\uDFFC-\uDFFF])|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83D[\uDC68\uDC69]\uD83C[\uDFFC-\uDFFF]|\uDEEF\u200D\uD83D\uDC69\uD83C[\uDFFC-\uDFFF])))?|\uDFFC(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:[\uDC68\uDC69]|\uDC8B\u200D\uD83D[\uDC68\uDC69])\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC30\u200D\uD83D\uDC69\uD83C[\uDFFB\uDFFD-\uDFFF])|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83D[\uDC68\uDC69]\uD83C[\uDFFB\uDFFD-\uDFFF]|\uDEEF\u200D\uD83D\uDC69\uD83C[\uDFFB\uDFFD-\uDFFF])))?|\uDFFD(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:[\uDC68\uDC69]|\uDC8B\u200D\uD83D[\uDC68\uDC69])\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC30\u200D\uD83D\uDC69\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83D[\uDC68\uDC69]\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF]|\uDEEF\u200D\uD83D\uDC69\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])))?|\uDFFE(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:[\uDC68\uDC69]|\uDC8B\u200D\uD83D[\uDC68\uDC69])\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC30\u200D\uD83D\uDC69\uD83C[\uDFFB-\uDFFD\uDFFF])|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83D[\uDC68\uDC69]\uD83C[\uDFFB-\uDFFD\uDFFF]|\uDEEF\u200D\uD83D\uDC69\uD83C[\uDFFB-\uDFFD\uDFFF])))?|\uDFFF(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D\uD83D(?:[\uDC68\uDC69]|\uDC8B\u200D\uD83D[\uDC68\uDC69])\uD83C[\uDFFB-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC30\u200D\uD83D\uDC69\uD83C[\uDFFB-\uDFFE])|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3]|\uDD1D\u200D\uD83D[\uDC68\uDC69]\uD83C[\uDFFB-\uDFFE]|\uDEEF\u200D\uD83D\uDC69\uD83C[\uDFFB-\uDFFE])))?))?|\uDD75(?:\uD83C[\uDFFB-\uDFFF]|\uFE0F)?(?:\u200D[\u2640\u2642]\uFE0F?)?|\uDE2E(?:\u200D\uD83D\uDCA8)?|\uDE35(?:\u200D\uD83D\uDCAB)?|\uDE36(?:\u200D\uD83C\uDF2B\uFE0F?)?|\uDE42(?:\u200D[\u2194\u2195]\uFE0F?)?|\uDEB6(?:\uD83C[\uDFFB-\uDFFF])?(?:\u200D(?:[\u2640\u2642]\uFE0F?(?:\u200D\u27A1\uFE0F?)?|\u27A1\uFE0F?))?)|\uD83E(?:[\uDD0C\uDD0F\uDD18-\uDD1F\uDD30-\uDD34\uDD36\uDD77\uDDB5\uDDB6\uDDBB\uDDD2\uDDD3\uDDD5\uDEC3-\uDEC5\uDEF0\uDEF2-\uDEF8](?:\uD83C[\uDFFB-\uDFFF])?|[\uDD26\uDD35\uDD37-\uDD39\uDD3C-\uDD3E\uDDB8\uDDB9\uDDCD\uDDCF\uDDD4\uDDD6-\uDDDD](?:\uD83C[\uDFFB-\uDFFF])?(?:\u200D[\u2640\u2642]\uFE0F?)?|[\uDDDE\uDDDF](?:\u200D[\u2640\u2642]\uFE0F?)?|[\uDD0D\uDD0E\uDD10-\uDD17\uDD20-\uDD25\uDD27-\uDD2F\uDD3A\uDD3F-\uDD45\uDD47-\uDD76\uDD78-\uDDB4\uDDB7\uDDBA\uDDBC-\uDDCC\uDDD0\uDDE0-\uDDFF\uDE70-\uDE7C\uDE80-\uDE8A\uDE8E-\uDEC2\uDEC6\uDEC8\uDECD-\uDEDC\uDEDF-\uDEEA\uDEEF]|\uDDCE(?:\uD83C[\uDFFB-\uDFFF])?(?:\u200D(?:[\u2640\u2642]\uFE0F?(?:\u200D\u27A1\uFE0F?)?|\u27A1\uFE0F?))?|\uDDD1(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3\uDE70]|\uDD1D\u200D\uD83E\uDDD1|\uDDD1\u200D\uD83E\uDDD2(?:\u200D\uD83E\uDDD2)?|\uDDD2(?:\u200D\uD83E\uDDD2)?))|\uD83C(?:\uDFFB(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D(?:\uD83D\uDC8B\u200D)?\uD83E\uDDD1\uD83C[\uDFFC-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC30\u200D\uD83E\uDDD1\uD83C[\uDFFC-\uDFFF])|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3\uDE70]|\uDD1D\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFF]|\uDEEF\u200D\uD83E\uDDD1\uD83C[\uDFFC-\uDFFF])))?|\uDFFC(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D(?:\uD83D\uDC8B\u200D)?\uD83E\uDDD1\uD83C[\uDFFB\uDFFD-\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC30\u200D\uD83E\uDDD1\uD83C[\uDFFB\uDFFD-\uDFFF])|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3\uDE70]|\uDD1D\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFF]|\uDEEF\u200D\uD83E\uDDD1\uD83C[\uDFFB\uDFFD-\uDFFF])))?|\uDFFD(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D(?:\uD83D\uDC8B\u200D)?\uD83E\uDDD1\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC30\u200D\uD83E\uDDD1\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3\uDE70]|\uDD1D\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFF]|\uDEEF\u200D\uD83E\uDDD1\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])))?|\uDFFE(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D(?:\uD83D\uDC8B\u200D)?\uD83E\uDDD1\uD83C[\uDFFB-\uDFFD\uDFFF]|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC30\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFD\uDFFF])|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3\uDE70]|\uDD1D\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFF]|\uDEEF\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFD\uDFFF])))?|\uDFFF(?:\u200D(?:[\u2695\u2696\u2708]\uFE0F?|\u2764\uFE0F?\u200D(?:\uD83D\uDC8B\u200D)?\uD83E\uDDD1\uD83C[\uDFFB-\uDFFE]|\uD83C[\uDF3E\uDF73\uDF7C\uDF84\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D(?:[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uDC30\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFE])|\uD83E(?:[\uDDAF\uDDBC\uDDBD](?:\u200D\u27A1\uFE0F?)?|[\uDDB0-\uDDB3\uDE70]|\uDD1D\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFF]|\uDEEF\u200D\uD83E\uDDD1\uD83C[\uDFFB-\uDFFE])))?))?|\uDEF1(?:\uD83C(?:\uDFFB(?:\u200D\uD83E\uDEF2\uD83C[\uDFFC-\uDFFF])?|\uDFFC(?:\u200D\uD83E\uDEF2\uD83C[\uDFFB\uDFFD-\uDFFF])?|\uDFFD(?:\u200D\uD83E\uDEF2\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])?|\uDFFE(?:\u200D\uD83E\uDEF2\uD83C[\uDFFB-\uDFFD\uDFFF])?|\uDFFF(?:\u200D\uD83E\uDEF2\uD83C[\uDFFB-\uDFFE])?))?)/g;
    };
  }
});

// src/main.ts
var main_exports = {};
__export(main_exports, {
  configPaths: () => configPaths,
  doctorDepsFromEnv: () => doctorDepsFromEnv,
  pluginConfigPaths: () => pluginConfigPaths,
  quotaCacheNeedsRefresh: () => quotaCacheNeedsRefresh,
  quotaCacheReadCandidates: () => quotaCacheReadCandidates,
  quotaCacheWritePath: () => quotaCacheWritePath,
  renderStatusline: () => renderStatusline,
  runCli: () => runCli,
  sameFrameRefreshBudgetMs: () => sameFrameRefreshBudgetMs,
  stdinTimeoutMs: () => stdinTimeoutMs,
  userConfigPath: () => userConfigPath,
  version: () => version
});
module.exports = __toCommonJS(main_exports);
var import_node_fs10 = __toESM(require("node:fs"));
var import_node_os6 = __toESM(require("node:os"));
var import_node_path9 = __toESM(require("node:path"));
var import_node_child_process3 = require("node:child_process");
var import_node_crypto2 = require("node:crypto");

// src/config.ts
var import_node_fs = __toESM(require("node:fs"));
function defaultConfig() {
  return {
    showModel: true,
    showPlan: false,
    flowHeader: true,
    showProgressBar: true,
    multiline: true,
    color: true,
    showGitBranch: true,
    showCWD: true,
    showAgentState: true,
    showCost: true,
    showTitle: false,
    titleSource: "title",
    titleMaxColumns: 24,
    titlePriority: "low",
    titlePosition: "adaptive",
    showMode: true,
    showIcons: true,
    showTokens: false,
    showTokenSpeed: true,
    showTtft: false,
    showCacheHit: true,
    showEnv: true,
    showTools: true,
    showSkills: true,
    showMcps: true,
    showTodos: false,
    showAgents: true,
    toolsMaxItems: 5,
    toolsScope: "turn",
    contextValue: "both",
    usageValue: "remaining",
    usageStyle: "compact",
    debug: false
  };
}
function loadFromPaths(paths) {
  for (const configPath of paths) {
    let raw;
    try {
      raw = import_node_fs.default.readFileSync(configPath, "utf8");
    } catch {
      continue;
    }
    return parseConfig(raw);
  }
  return defaultConfig();
}
function parseConfig(raw) {
  try {
    return merge(defaultConfig(), JSON.parse(stripBom(raw)));
  } catch {
    return defaultConfig();
  }
}
function stripBom(text) {
  return text.startsWith("\uFEFF") ? text.slice(1) : text;
}
function merge(base, patch) {
  if (typeof patch.show_model === "boolean") base.showModel = patch.show_model;
  if (typeof patch.show_plan === "boolean") base.showPlan = patch.show_plan;
  if (typeof patch.flow_header === "boolean") base.flowHeader = patch.flow_header;
  if (typeof patch.show_progress_bar === "boolean") base.showProgressBar = patch.show_progress_bar;
  if (typeof patch.multiline === "boolean") base.multiline = patch.multiline;
  if (typeof patch.color === "boolean") base.color = patch.color;
  if (typeof patch.show_git_branch === "boolean") base.showGitBranch = patch.show_git_branch;
  if (typeof patch.show_cwd === "boolean") base.showCWD = patch.show_cwd;
  if (typeof patch.show_agent_state === "boolean") base.showAgentState = patch.show_agent_state;
  if (typeof patch.show_cost === "boolean") base.showCost = patch.show_cost;
  if (typeof patch.show_title === "boolean") base.showTitle = patch.show_title;
  if (patch.title_source === "title" || patch.title_source === "auto" || patch.title_source === "first_prompt" || patch.title_source === "both") {
    base.titleSource = patch.title_source;
  }
  if (typeof patch.title_max_columns === "number" && Number.isFinite(patch.title_max_columns) && patch.title_max_columns >= 8) {
    base.titleMaxColumns = Math.min(200, Math.trunc(patch.title_max_columns));
  }
  if (patch.title_priority === "low" || patch.title_priority === "high") {
    base.titlePriority = patch.title_priority;
  }
  if (patch.title_position === "adaptive" || patch.title_position === "inline") {
    base.titlePosition = patch.title_position;
  }
  if (typeof patch.show_mode === "boolean") base.showMode = patch.show_mode;
  if (typeof patch.show_icons === "boolean") base.showIcons = patch.show_icons;
  if (typeof patch.show_tokens === "boolean") base.showTokens = patch.show_tokens;
  if (typeof patch.show_token_speed === "boolean") base.showTokenSpeed = patch.show_token_speed;
  if (typeof patch.show_ttft === "boolean") base.showTtft = patch.show_ttft;
  if (typeof patch.show_cache_hit === "boolean") base.showCacheHit = patch.show_cache_hit;
  if (typeof patch.show_env === "boolean") base.showEnv = patch.show_env;
  if (typeof patch.show_tools === "boolean") base.showTools = patch.show_tools;
  if (typeof patch.show_skills === "boolean") base.showSkills = patch.show_skills;
  if (typeof patch.show_mcps === "boolean") base.showMcps = patch.show_mcps;
  if (typeof patch.show_todos === "boolean") base.showTodos = patch.show_todos;
  if (typeof patch.show_agents === "boolean") base.showAgents = patch.show_agents;
  if (typeof patch.tools_max_items === "number" && Number.isFinite(patch.tools_max_items) && patch.tools_max_items >= 1) {
    base.toolsMaxItems = Math.min(20, Math.trunc(patch.tools_max_items));
  }
  if (patch.tools_scope === "turn" || patch.tools_scope === "session") {
    base.toolsScope = patch.tools_scope;
  }
  if (typeof patch.context_value === "string" && patch.context_value !== "") base.contextValue = patch.context_value;
  if (typeof patch.usage_value === "string" && patch.usage_value !== "") base.usageValue = patch.usage_value;
  if (patch.usage_style === "compact" || patch.usage_style === "bar") {
    base.usageStyle = patch.usage_style;
  }
  if (typeof patch.debug === "boolean") base.debug = patch.debug;
  return base;
}

// src/quota.ts
var import_node_fs2 = __toESM(require("node:fs"));
function validQuotaAmount(amount) {
  return typeof amount === "number" && Number.isFinite(amount) && amount >= 0;
}
function formatQuotaAmount(amount) {
  if (amount > 0 && amount < 0.01) return "<0.01";
  const units = [[1, "", 1e6], [1e6, "M", 1e3], [1e9, "B", 1e3], [1e12, "T", 1e3]];
  for (const [size, suffix, limit] of units) {
    const value = Number((amount / size).toFixed(2));
    if (value < limit) return `${value}${suffix}`;
  }
  return ">999T";
}
function load(cachePath) {
  let raw;
  try {
    raw = import_node_fs2.default.readFileSync(cachePath, "utf8");
  } catch {
    return [null, false];
  }
  try {
    const cache = JSON.parse(raw);
    if (cache.models === null || typeof cache.models !== "object") {
      cache.models = {};
    }
    return [cache, true];
  } catch {
    return [null, false];
  }
}
function matchModel(cache, model) {
  if (!cache) {
    return [null, false];
  }
  if (Object.prototype.hasOwnProperty.call(cache.models, model)) {
    return [cache.models[model], true];
  }
  const needle = normalize(model);
  for (const [label, quota] of Object.entries(cache.models)) {
    const haystack = normalize(label);
    if (haystack.includes(needle) || needle.includes(haystack)) {
      return [quota, true];
    }
  }
  return [null, false];
}
function usagePercent(quota) {
  let remaining = quota.remainingFraction;
  if (remaining < 0) remaining = 0;
  if (remaining > 1) remaining = 1;
  return Math.trunc((1 - remaining) * 100 + 0.5);
}
var goZeroTimeMs = Date.parse("0001-01-01T00:00:00Z");
function isUnsetResetTime(resetMs) {
  return resetMs === 0 || resetMs === goZeroTimeMs;
}
function normalize(input) {
  let out = input.toLowerCase();
  for (const old of ["gemini", "(", ")", "-", "_"]) {
    out = out.split(old).join(" ");
  }
  return out.trim().split(/\s+/).filter(Boolean).join(" ");
}

// src/quotaProbe.ts
var import_node_fs3 = __toESM(require("node:fs"));
var import_node_http = __toESM(require("node:http"));
var import_node_https = __toESM(require("node:https"));
var import_node_path = __toESM(require("node:path"));
var import_node_child_process = require("node:child_process");
var import_node_crypto = require("node:crypto");
var loopbackRequestTimeoutMs = 1500;
var discoveryCommandTimeoutMs = 1e3;
var probeAuthRejected = /* @__PURE__ */ Symbol("agy-hud.probeAuthRejected");
function parseLanguageServerInfo(psOutput) {
  for (const line of psOutput.split(/\r?\n/)) {
    if (!line.includes("language_server") || !line.includes("--csrf_token")) {
      continue;
    }
    const parts = line.trim().split(/\s+/);
    const pid = parts.length > 1 ? parts[1] : "";
    const tokenMatch = line.match(/--csrf_token\s+([a-zA-Z0-9-]+)/);
    if (pid !== "" && /^\d+$/.test(pid) && tokenMatch) {
      return { pid, csrfToken: tokenMatch[1] };
    }
  }
  return null;
}
var agyCommand = /(?:^|\s)(?:\/\S+\/)?agy(?=\s|$)(?:\s+(\S+))?/;
function parseAgyServerInfos(psOutput) {
  const infos = [];
  for (const line of psOutput.split(/\r?\n/)) {
    const row = line.match(/^\s*\S+\s+(\d+)\s+(.+)$/);
    if (!row) continue;
    const command = row[2].match(agyCommand);
    if (command && command[1] !== "acp") {
      infos.push({ pid: row[1], csrfToken: "", kind: "agy" });
    }
  }
  return infos;
}
function parseListeningPorts(lsofOutput) {
  const ports = /* @__PURE__ */ new Set();
  for (const line of lsofOutput.split(/\r?\n/)) {
    if (!line.includes("LISTEN")) {
      continue;
    }
    const match = line.match(/(?:127\.0\.0\.1|localhost|\*|\[::1\]):(\d+)\b/);
    if (match) {
      ports.add(Number(match[1]));
    }
  }
  return [...ports];
}
function buildQuotaCache(rawResponse, now) {
  if (!isRecord(rawResponse)) {
    return null;
  }
  const userStatus = asRecord(rawResponse.userStatus);
  const email = typeof userStatus.email === "string" ? maskEmail(userStatus.email) : "masked@email.com";
  const planStatus = asRecord(userStatus.planStatus);
  const planInfo = asRecord(planStatus.planInfo);
  const planName = typeof planInfo.planName === "string" ? planInfo.planName : "Free";
  const cascade = asRecord(userStatus.cascadeModelConfigData);
  const configs = Array.isArray(cascade.clientModelConfigs) ? cascade.clientModelConfigs : [];
  const models = {};
  for (const item of configs) {
    const model = asRecord(item);
    const label = typeof model.label === "string" ? model.label : "";
    const quotaInfo2 = asRecord(model.quotaInfo);
    if (label === "" || Object.keys(quotaInfo2).length === 0) {
      continue;
    }
    const resetTime = typeof quotaInfo2.resetTime === "string" ? quotaInfo2.resetTime : "";
    const remainingFraction = typeof quotaInfo2.remainingFraction === "number" ? quotaInfo2.remainingFraction : resetTime === "" ? 1 : 0;
    models[label] = { remainingFraction, resetTime };
  }
  if (Object.keys(models).length === 0) {
    return null;
  }
  const cache = {
    timestamp: now.toISOString().replace(".000Z", "Z"),
    email,
    plan_name: planName,
    models
  };
  const lines = ["=== QUOTA SUMMARY ===", `Plan: ${planName}`, `Cache Timestamp: ${cache.timestamp}`];
  for (const [model, quota] of Object.entries(models)) {
    const usedPct = Math.trunc((1 - quota.remainingFraction) * 100 + 0.5);
    let line = `- ${model.padEnd(30, " ")} : Usage ${String(usedPct).padStart(3, " ")}%`;
    if (usedPct > 0 && quota.resetTime !== "") {
      line += ` | Reset ${quota.resetTime}`;
    }
    lines.push(line);
  }
  lines.push("=====================");
  return { cache, summary: lines.join("\n") };
}
async function refreshQuota(cachePath, runtime = defaultRuntime(), signal, budgetMs) {
  const aborted = { ok: false, message: "Quota refresh aborted." };
  const deadlineMs = budgetMs !== void 0 && Number.isFinite(budgetMs) && budgetMs > 0 ? performance.now() + budgetMs : void 0;
  const remainingMs = () => deadlineMs === void 0 ? void 0 : Math.max(0, Math.floor(deadlineMs - performance.now()));
  const budgetExpired = (minWorkMs = 0) => {
    if (signal?.aborted) return true;
    const rem = remainingMs();
    return rem !== void 0 && rem <= minWorkMs;
  };
  const commandLimitMs = () => {
    const rem = remainingMs();
    return rem === void 0 ? void 0 : Math.min(discoveryCommandTimeoutMs, rem);
  };
  const requestLimitMs = () => {
    const rem = remainingMs();
    return rem === void 0 ? void 0 : Math.min(loopbackRequestTimeoutMs, rem);
  };
  if (budgetExpired()) return aborted;
  if ((runtime.platform ?? process.platform) === "win32") {
    return {
      ok: false,
      authRejected: true,
      message: "Loopback quota discovery needs ps and lsof, which Windows does not have, so quota comes from agy /usage."
    };
  }
  const hint = loadServerHint(cachePath, runtime, commandLimitMs());
  if (budgetExpired()) return aborted;
  if (hint) {
    const raw = await tryRequest(runtime, hint.port, "", signal, requestLimitMs());
    if (budgetExpired()) return aborted;
    const built = buildQuotaCache(raw, runtime.now());
    if (built) return saveQuotaCache(cachePath, built, runtime);
    saveServerHint(cachePath, null, runtime);
  }
  if (budgetExpired(50)) return aborted;
  let psOutput;
  try {
    psOutput = runtime.ps(commandLimitMs());
  } catch (error) {
    if (budgetExpired()) return aborted;
    return { ok: false, message: `Could not list running processes: ${error instanceof Error ? error.message : String(error)}` };
  }
  if (budgetExpired()) return aborted;
  const languageServer = parseLanguageServerInfo(psOutput);
  const candidates = [...parseAgyServerInfos(psOutput), ...languageServer ? [languageServer] : []];
  if (candidates.length === 0) {
    return { ok: false, message: "No running language_server or agy quota server found." };
  }
  let sawPort = false;
  let sawResponse = false;
  let sawAuthRejection = false;
  for (const info of candidates) {
    if (budgetExpired(50)) return aborted;
    let ports;
    try {
      ports = parseListeningPorts(runtime.lsof(info.pid, commandLimitMs()));
    } catch {
      if (budgetExpired()) return aborted;
      continue;
    }
    if (ports.length > 0) {
      sawPort = true;
    }
    for (const port of ports) {
      if (budgetExpired(50)) return aborted;
      const rawResponse = await tryRequest(runtime, port, info.csrfToken, signal, requestLimitMs());
      if (budgetExpired()) return aborted;
      if (rawResponse === probeAuthRejected) {
        sawAuthRejection = true;
        continue;
      }
      if (rawResponse) sawResponse = true;
      const built = buildQuotaCache(rawResponse, runtime.now());
      if (built) {
        const result = saveQuotaCache(cachePath, built, runtime);
        if (info.kind === "agy" && !budgetExpired(50)) {
          const identity = processIdentity(runtime, info.pid, commandLimitMs());
          if (identity) {
            saveServerHint(cachePath, { pid: info.pid, port, identity, discoveredAt: runtime.now().toISOString() }, runtime);
          }
        }
        return result;
      }
    }
  }
  if (!sawPort) {
    return { ok: false, message: "No listening ports found on quota server." };
  }
  if (!sawResponse && sawAuthRejection) {
    return {
      ok: false,
      authRejected: true,
      message: "The quota server rejected GetUserStatus as unauthenticated (missing CSRF token). Newer Antigravity CLI releases require a token the status line does not receive, so the HUD shows the quota from the status-line payload only."
    };
  }
  if (!sawResponse) {
    return { ok: false, message: "Failed to query GetUserStatus from all identified ports." };
  }
  return { ok: false, message: "GetUserStatus returned malformed quota data." };
}
function saveQuotaCache(cachePath, built, runtime) {
  runtime.mkdir(import_node_path.default.dirname(cachePath));
  runtime.writeFile(cachePath, `${JSON.stringify(built.cache, null, 2)}
`);
  return {
    ok: true,
    message: `Successfully cached processed quota data to ${cachePath}`,
    cachePath,
    summary: built.summary
  };
}
function loadServerHint(cachePath, runtime, timeoutMs) {
  try {
    const raw = runtime.readFile?.(`${cachePath}.server.json`);
    if (!raw || raw.length > 4096) return null;
    const hint = JSON.parse(raw);
    if (!hint || typeof hint.pid !== "string" || !/^[1-9]\d{0,9}$/.test(hint.pid) || Number(hint.pid) > 2147483647 || !Number.isInteger(hint.port) || hint.port < 1 || hint.port > 65535 || typeof hint.identity !== "string" || hint.identity === "" || typeof hint.discoveredAt !== "string") return null;
    const age = runtime.now().getTime() - Date.parse(hint.discoveredAt);
    if (!Number.isFinite(age) || age < 0 || age >= 5 * 60 * 1e3) return null;
    if (processIdentity(runtime, hint.pid, timeoutMs) !== hint.identity) return null;
    const command = runtime.processCommand?.(hint.pid, timeoutMs).trim().match(agyCommand);
    return command?.index === 0 && command[1] !== "acp" ? hint : null;
  } catch {
    return null;
  }
}
function processIdentity(runtime, pid, timeoutMs) {
  try {
    return runtime.processIdentity?.(pid, timeoutMs) || null;
  } catch {
    return null;
  }
}
function saveServerHint(cachePath, hint, runtime) {
  try {
    runtime.writeFile(`${cachePath}.server.json`, `${JSON.stringify(hint)}
`);
  } catch {
  }
}
async function tryRequest(runtime, port, csrfToken, signal, timeoutMs) {
  try {
    return await runtime.request(port, csrfToken, signal, timeoutMs);
  } catch {
    return null;
  }
}
function effectiveTimeoutMs(limitMs, fallbackMs) {
  if (limitMs === void 0 || !Number.isFinite(limitMs)) return fallbackMs;
  return Math.max(50, Math.min(fallbackMs, Math.floor(limitMs)));
}
function defaultRuntime() {
  return {
    ps: (timeoutMs) => (0, import_node_child_process.execFileSync)("ps", ["auxww"], {
      encoding: "utf8",
      timeout: effectiveTimeoutMs(timeoutMs, discoveryCommandTimeoutMs)
    }),
    lsof: (pid, timeoutMs) => (0, import_node_child_process.execFileSync)("lsof", ["-nP", "-iTCP", "-a", "-p", pid], {
      encoding: "utf8",
      timeout: effectiveTimeoutMs(timeoutMs, discoveryCommandTimeoutMs)
    }),
    request: (port, csrfToken, signal, timeoutMs) => queryLanguageServer(port, csrfToken, signal, effectiveTimeoutMs(timeoutMs, loopbackRequestTimeoutMs)),
    now: () => /* @__PURE__ */ new Date(),
    readFile: (filePath) => import_node_fs3.default.readFileSync(filePath, "utf8"),
    processIdentity: (pid, timeoutMs) => {
      const identity = (0, import_node_child_process.execFileSync)("ps", ["-p", pid, "-o", "lstart=", "-o", "comm="], {
        encoding: "utf8",
        timeout: effectiveTimeoutMs(timeoutMs, discoveryCommandTimeoutMs),
        env: { ...process.env, LC_ALL: "C" }
      }).trim();
      const match = identity.match(/^\w{3}\s+\w{3}\s+\d{1,2}\s+\d{2}:\d{2}:\d{2}\s+\d{4}\s+(.+)$/);
      return match && import_node_path.default.basename(match[1]) === "agy" ? identity : null;
    },
    processCommand: (pid, timeoutMs) => (0, import_node_child_process.execFileSync)("ps", ["-ww", "-p", pid, "-o", "args="], {
      encoding: "utf8",
      timeout: effectiveTimeoutMs(timeoutMs, discoveryCommandTimeoutMs)
    }),
    // The cache carries a masked email, plan name, and per-model quota, so keep it private instead
    // of leaving it world-readable under the default umask. Write via temp+rename so concurrent
    // status-line renders never observe a truncated file.
    writeFile: (filePath, data) => {
      const tmpPath = `${filePath}.${process.pid}.${(0, import_node_crypto.randomUUID)().slice(0, 8)}.tmp`;
      try {
        import_node_fs3.default.writeFileSync(tmpPath, data, { encoding: "utf8", mode: 384 });
        import_node_fs3.default.chmodSync(tmpPath, 384);
        import_node_fs3.default.renameSync(tmpPath, filePath);
      } catch (error) {
        try {
          import_node_fs3.default.unlinkSync(tmpPath);
        } catch {
        }
        throw error;
      }
    },
    mkdir: (dirPath) => import_node_fs3.default.mkdirSync(dirPath, { recursive: true, mode: 448 })
  };
}
async function queryLanguageServer(port, csrfToken, signal, timeoutMs = loopbackRequestTimeoutMs) {
  if (signal?.aborted) return null;
  const endpoint = `/exa.language_server_pb.LanguageServerService/GetUserStatus`;
  const headers = {
    "Content-Type": "application/json",
    "Connect-Protocol-Version": "1"
  };
  if (csrfToken !== "") {
    headers["X-Codeium-Csrf-Token"] = csrfToken;
  }
  const httpsResult = await requestJson(import_node_https.default, {
    protocol: "https:",
    hostname: "127.0.0.1",
    port,
    path: endpoint,
    method: "POST",
    headers,
    rejectUnauthorized: false,
    signal
  }, timeoutMs);
  if (signal?.aborted) return null;
  if (httpsResult !== null) {
    return httpsResult;
  }
  return requestJson(import_node_http.default, {
    protocol: "http:",
    hostname: "127.0.0.1",
    port,
    path: endpoint,
    method: "POST",
    headers,
    signal
  }, timeoutMs);
}
function requestJson(mod, options, timeoutMs) {
  return new Promise((outerResolve) => {
    let timer;
    const resolve = (value) => {
      clearTimeout(timer);
      outerResolve(value);
    };
    const req = mod.request(options, (res) => {
      const chunks = [];
      res.on("close", () => {
        if (!res.complete) resolve(null);
      });
      res.on("error", () => resolve(null));
      res.on("data", (chunk) => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)));
      res.on("end", () => {
        if (res.statusCode === 401) {
          resolve(probeAuthRejected);
          return;
        }
        if (!res.statusCode || res.statusCode < 200 || res.statusCode >= 300) {
          resolve(null);
          return;
        }
        try {
          resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
        } catch {
          resolve(null);
        }
      });
    });
    timer = setTimeout(() => {
      req.destroy();
      resolve(null);
    }, timeoutMs);
    req.on("error", () => resolve(null));
    req.write("{}");
    req.end();
  });
}
function maskEmail(email) {
  const at = email.indexOf("@");
  if (at < 0) {
    return "masked@email.com";
  }
  return `${email.slice(0, 3)}***${email.slice(at)}`;
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function asRecord(value) {
  return isRecord(value) ? value : {};
}

// src/usageCommand.ts
var import_node_fs4 = __toESM(require("node:fs"));
var import_node_os = __toESM(require("node:os"));
var import_node_path2 = __toESM(require("node:path"));
var import_node_child_process2 = require("node:child_process");
var usageArgs = ["-p", "/usage", "--output-format", "json", "--print-timeout", "30s"];
async function queryUsage(runner = runAgy) {
  const result = await runner(usageArgs, { ...process.env, AGY_HUD_NESTED: "1", AGY_CLI_DISABLE_AUTO_UPDATE: "true" });
  if (result.error !== void 0) {
    return { ok: false, message: "agy /usage failed: could not start agy." };
  }
  if (result.timedOut) {
    return { ok: false, message: "agy /usage failed: timed out." };
  }
  if (result.code !== 0) {
    return { ok: false, message: `agy /usage failed: exit ${result.code ?? "signal"}.` };
  }
  const quota = parseUsageOutput(result.stdout);
  if (quota === null) {
    return { ok: false, message: "agy /usage failed: unreadable output." };
  }
  return { ok: true, quota };
}
function parseUsageOutput(stdout) {
  let parsed;
  try {
    parsed = JSON.parse(stdout);
  } catch {
    return null;
  }
  const groups = record(record(record(parsed).command).data).groups;
  if (!Array.isArray(groups)) {
    return null;
  }
  const quota = {};
  for (const group of groups) {
    const buckets = record(group).buckets;
    if (!Array.isArray(buckets)) continue;
    for (const raw of buckets) {
      const bucket = record(raw);
      const id = bucket.id;
      const fraction = bucket.remaining_fraction;
      const amount = bucket.remaining_amount;
      const reset = bucket.reset_time;
      if (typeof id !== "string" || !/^[a-z0-9][a-z0-9_-]{0,39}$/.test(id)) continue;
      if (bucket.disabled === true) {
        quota[id] = { disabled: true };
        continue;
      }
      const resetOmitted = reset === void 0 || reset === "";
      if (!resetOmitted && (typeof reset !== "string" || !Number.isFinite(Date.parse(reset)))) continue;
      if (typeof fraction === "number" && Number.isFinite(fraction) && fraction >= 0 && fraction <= 1) {
        if (resetOmitted) {
          if (fraction === 1) {
            quota[id] = { remaining_fraction: 1 };
          }
        } else {
          quota[id] = { remaining_fraction: fraction, reset_time: reset };
        }
      } else if (!resetOmitted && validQuotaAmount(amount)) {
        quota[id] = { remaining_amount: amount, reset_time: reset };
      }
    }
  }
  return Object.keys(quota).length > 0 ? quota : null;
}
var scratchPrefix = "agy-hud-usage-";
var staleScratchMs = 60 * 60 * 1e3;
function runAgy(args, env, options = {}) {
  const { command = "agy", timeoutMs = 45 * 1e3, maxBytes = 1024 * 1024, platform = process.platform } = options;
  return new Promise((resolve) => {
    let scratch;
    try {
      sweepStaleScratch(import_node_os.default.tmpdir());
      scratch = import_node_fs4.default.mkdtempSync(import_node_path2.default.join(import_node_os.default.tmpdir(), scratchPrefix));
    } catch (error) {
      resolve({ code: null, stdout: "", timedOut: false, error: String(error) });
      return;
    }
    const chunks = [];
    let size = 0;
    let timedOut = false;
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      child.stdout.destroy();
      try {
        import_node_fs4.default.rmSync(scratch, { recursive: true, force: true });
      } catch {
      }
      resolve(result);
    };
    const detached = platform !== "win32";
    const child = (0, import_node_child_process2.spawn)(command, args, { cwd: scratch, env, stdio: ["ignore", "pipe", "ignore"], detached, windowsHide: true });
    let treeKillStarted = false;
    const killGroup = () => {
      if (platform === "win32") {
        if (treeKillStarted) return;
        treeKillStarted = true;
        killWindowsTree(child);
        return;
      }
      try {
        if (child.pid !== void 0) process.kill(-child.pid, "SIGKILL");
      } catch {
        child.kill("SIGKILL");
      }
    };
    const timer = setTimeout(() => {
      timedOut = true;
      killGroup();
    }, timeoutMs);
    child.stdout.on("data", (chunk) => {
      if (size + chunk.length > maxBytes) {
        chunks.push(chunk.subarray(0, maxBytes - size));
        size = maxBytes;
        killGroup();
        return;
      }
      chunks.push(chunk);
      size += chunk.length;
    });
    child.on("error", (error) => finish({ code: null, stdout: "", timedOut: false, error: String(error) }));
    child.on("close", (code) => finish({ code, stdout: Buffer.concat(chunks).toString("utf8"), timedOut }));
    child.on("exit", (code) => {
      setTimeout(() => {
        if (settled) return;
        killGroup();
        finish({ code, stdout: Buffer.concat(chunks).toString("utf8"), timedOut });
      }, 500).unref();
    });
  });
}
function record(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value) ? value : {};
}
function killWindowsTree(child) {
  if (child.pid === void 0 || child.exitCode !== null || child.signalCode !== null) return;
  const systemRoot = process.env.SystemRoot || process.env.windir || "C:\\Windows";
  const taskkill = import_node_path2.default.win32.join(systemRoot, "System32", "taskkill.exe");
  let ended = false;
  try {
    const result = (0, import_node_child_process2.spawnSync)(taskkill, ["/T", "/F", "/PID", String(child.pid)], { stdio: "ignore", windowsHide: true, timeout: 5e3 });
    ended = result.error === void 0 && result.status === 0;
  } catch {
  }
  if (!ended) child.kill("SIGKILL");
}
function sweepStaleScratch(root, now = Date.now()) {
  let names;
  try {
    names = import_node_fs4.default.readdirSync(root);
  } catch {
    return;
  }
  for (const name of names) {
    if (!name.startsWith(scratchPrefix)) continue;
    const dir = import_node_path2.default.join(root, name);
    try {
      const stat = import_node_fs4.default.lstatSync(dir);
      if (!stat.isDirectory() || now - stat.mtimeMs < staleScratchMs) continue;
      import_node_fs4.default.rmSync(dir, { recursive: true, force: true });
    } catch {
    }
  }
}

// src/gitinfo.ts
var import_node_fs5 = __toESM(require("node:fs"));
var import_node_path3 = __toESM(require("node:path"));
function branch(cwd) {
  if (cwd === "") {
    return "";
  }
  let dir;
  try {
    dir = import_node_path3.default.resolve(cwd);
  } catch {
    dir = cwd;
  }
  for (let i = 0; i < 8; i++) {
    const raw = readHEAD(dir);
    if (raw !== null) {
      return parseHEAD(raw.trim());
    }
    const parent = import_node_path3.default.dirname(dir);
    if (parent === dir) {
      break;
    }
    dir = parent;
  }
  return "";
}
function readHEAD(dir) {
  const gitPath = import_node_path3.default.join(dir, ".git");
  let stat;
  try {
    stat = import_node_fs5.default.statSync(gitPath);
  } catch {
    return null;
  }
  if (stat.isDirectory()) {
    try {
      return import_node_fs5.default.readFileSync(import_node_path3.default.join(gitPath, "HEAD"), "utf8");
    } catch {
      return null;
    }
  }
  let raw;
  try {
    raw = import_node_fs5.default.readFileSync(gitPath, "utf8");
  } catch {
    return null;
  }
  let gitDir = parseGitDirFile(raw.trim());
  if (gitDir === "") {
    return null;
  }
  if (!import_node_path3.default.isAbsolute(gitDir)) {
    gitDir = import_node_path3.default.join(dir, gitDir);
  }
  try {
    return import_node_fs5.default.readFileSync(import_node_path3.default.join(gitDir, "HEAD"), "utf8");
  } catch {
    return null;
  }
}
function parseGitDirFile(raw) {
  if (!raw.startsWith("gitdir:")) {
    return "";
  }
  return raw.slice("gitdir:".length).trim();
}
function parseHEAD(head) {
  if (head.startsWith("ref:")) {
    const ref = head.slice("ref:".length).trim();
    if (ref.startsWith("refs/heads/")) {
      return ref.slice("refs/heads/".length);
    }
    return import_node_path3.default.basename(ref);
  }
  if (head.length > 7) {
    return head.slice(0, 7);
  }
  return head;
}

// src/ansi.ts
var import_string_width = __toESM(require_string_width());
var import_strip_ansi = __toESM(require_strip_ansi());
var import_emoji_regex = __toESM(require_emoji_regex2());
var graphemes = new Intl.Segmenter(void 0, { granularity: "grapheme" });
var emoji = (0, import_emoji_regex.default)();
function strip(input) {
  return (0, import_strip_ansi.default)(input);
}
function visibleLen(input) {
  const text = strip(input).replace(emoji, "  ").replace(/[\p{Mark}\p{Default_Ignorable_Code_Point}]/gu, "");
  return (0, import_string_width.default)(text);
}
function truncateColumns(input, width) {
  let result = "";
  let columns = 0;
  for (const { segment } of graphemes.segment(strip(input))) {
    const next = visibleLen(segment);
    if (columns + next > width) break;
    result += segment;
    columns += next;
  }
  return result;
}

// src/summary.ts
var import_node_fs6 = __toESM(require("node:fs"));
var import_node_os2 = __toESM(require("node:os"));
var import_node_path4 = __toESM(require("node:path"));
var safeConversationId = /^[0-9A-Za-z_-]{1,128}$/;
var titleConversationId = /^[0-9a-z][0-9a-z_-]{0,127}$/;
function sanitizeTitleText(raw) {
  if (typeof raw !== "string") return "";
  const text = raw.replace(new RegExp("\\p{Cc}", "gu"), " ").replace(new RegExp("(?![\\u200C\\u200D\\u{E0020}-\\u{E007F}])\\p{Cf}", "gu"), "").trim().split(/\s+/).filter(Boolean).join(" ");
  return visibleLen(text) > 0 ? text : "";
}
function extractUserRequest(content) {
  const reqMatch = content.match(/<USER_REQUEST>\s*([\s\S]*?)\s*<\/USER_REQUEST>/);
  let body;
  if (reqMatch && reqMatch[1]) {
    body = reqMatch[1];
  } else {
    const openIdx = content.indexOf("<USER_REQUEST>");
    if (openIdx >= 0) {
      body = content.slice(openIdx + "<USER_REQUEST>".length);
    } else {
      body = content.replace(/<ADDITIONAL_METADATA>[\s\S]*?<\/ADDITIONAL_METADATA>/g, " ").replace(/<USER_SETTINGS_CHANGE>[\s\S]*?<\/USER_SETTINGS_CHANGE>/g, " ");
    }
  }
  return sanitizeTitleText(body.replace(/https?:\/\/(?:www\.)?/gi, ""));
}
function resolveTranscriptPath(conversationId, homedir = import_node_os2.default.homedir(), brainDir) {
  if (typeof conversationId !== "string" || !safeConversationId.test(conversationId)) {
    return null;
  }
  const base = brainDir || (homedir ? import_node_path4.default.join(homedir, ".gemini", "antigravity-cli", "brain") : "");
  return base ? import_node_path4.default.join(base, conversationId, ".system_generated", "logs", "transcript.jsonl") : null;
}
function decodeCutContent(line) {
  if (!line.trimStart().startsWith("{")) return "";
  const tokens = /([{}\[\]])|"((?:[^"\\\u0000-\u001f]|\\(?:["\\/bfnrt]|u[0-9a-fA-F]{4}))*)(")?(\s*:)?/g;
  const stringValue = /\s*"((?:[^"\\\u0000-\u001f]|\\(?:["\\/bfnrt]|u[0-9a-fA-F]{4}))*)(")?/y;
  let depth = 0;
  let type;
  let content = "";
  for (const match of line.matchAll(tokens)) {
    const [token, delimiter, value, closingQuote, colon] = match;
    if (delimiter) {
      depth += delimiter === "{" || delimiter === "[" ? 1 : -1;
      if (depth === 0) break;
    } else if (!closingQuote) {
      break;
    } else if (depth === 1 && colon) {
      const key = JSON.parse('"' + value + '"');
      if (key !== "type" && key !== "content") continue;
      stringValue.lastIndex = match.index + token.length;
      const field = stringValue.exec(line);
      if (key === "type") type = field?.[2] ? JSON.parse('"' + field[1] + '"') : void 0;
      else content = field ? JSON.parse('"' + field[1] + '"') : "";
    }
  }
  return type === "USER_INPUT" ? content : "";
}
function readFirstUserPrompt(conversationId, opts = {}) {
  const transcriptPath = resolveTranscriptPath(conversationId, opts.homedir, opts.brainDir);
  if (!transcriptPath) return "";
  const maxBytes = opts.maxBytes ?? 16384;
  let fd;
  try {
    fd = import_node_fs6.default.openSync(transcriptPath, "r");
    const buf = Buffer.alloc(maxBytes);
    const bytesRead = import_node_fs6.default.readSync(fd, buf, 0, buf.length, 0);
    if (bytesRead <= 0) return "";
    const lines = buf.toString("utf8", 0, bytesRead).split("\n");
    for (const [index, line] of lines.entries()) {
      if (!line.trim()) continue;
      try {
        const entry = JSON.parse(line);
        if (entry && entry.type === "USER_INPUT" && typeof entry.content === "string") {
          const text = extractUserRequest(entry.content);
          if (text !== "") return text;
        }
      } catch {
        if (bytesRead === maxBytes && index === lines.length - 1) {
          return extractUserRequest(decodeCutContent(line));
        }
      }
    }
  } catch {
    return "";
  } finally {
    if (fd !== void 0) {
      try {
        import_node_fs6.default.closeSync(fd);
      } catch {
      }
    }
  }
  return "";
}
function titlesDir(env = process.env, homedir = import_node_os2.default.homedir()) {
  const explicit = env.AGY_HUD_TITLES_DIR;
  if (explicit) {
    return explicit;
  }
  const xdg = env.XDG_CONFIG_HOME;
  if (xdg && import_node_path4.default.isAbsolute(xdg)) {
    return import_node_path4.default.join(xdg, "agy-hud", "titles");
  }
  if (!homedir) {
    return "";
  }
  return import_node_path4.default.join(homedir, ".config", "agy-hud", "titles");
}
var titleExt = ".txt";
function titlePath(conversationId, dir) {
  if (!titleConversationId.test(conversationId)) {
    throw new Error("Invalid conversation ID.");
  }
  if (!dir) {
    throw new Error("Could not determine the custom titles directory.");
  }
  return import_node_path4.default.join(dir, conversationId + titleExt);
}
function isMissing(error) {
  return error.code === "ENOENT";
}
function readCustomTitle(conversationId, dir) {
  return sanitizeTitleText(stripBom(import_node_fs6.default.readFileSync(titlePath(conversationId, dir), "utf8")));
}
function getCustomTitle(conversationId, dir) {
  try {
    return readCustomTitle(conversationId, dir);
  } catch (error) {
    if (isMissing(error)) return "";
    throw error;
  }
}
function setCustomTitle(conversationId, title2, dir) {
  const filePath = titlePath(conversationId, dir);
  const clean = sanitizeTitleText(title2);
  if (clean === "") {
    throw new Error("Summary text must not be empty.");
  }
  import_node_fs6.default.mkdirSync(dir, { recursive: true, mode: 448 });
  const tmpPath = import_node_path4.default.join(dir, `.${conversationId}.${process.pid}.${Date.now()}.tmp`);
  const fd = import_node_fs6.default.openSync(tmpPath, "wx", 384);
  try {
    try {
      import_node_fs6.default.writeFileSync(fd, `${clean}
`, "utf8");
    } finally {
      import_node_fs6.default.closeSync(fd);
    }
    import_node_fs6.default.renameSync(tmpPath, filePath);
  } catch (error) {
    import_node_fs6.default.rmSync(tmpPath, { force: true });
    throw error;
  }
  return clean;
}
function clearCustomTitle(conversationId, dir) {
  try {
    import_node_fs6.default.unlinkSync(titlePath(conversationId, dir));
    return true;
  } catch (error) {
    if (isMissing(error)) return false;
    throw error;
  }
}
function listCustomTitles(dir) {
  const titles = [];
  const errors = [];
  let names;
  try {
    names = import_node_fs6.default.readdirSync(dir);
  } catch (error) {
    if (isMissing(error)) return { titles, errors };
    throw error;
  }
  const ids = names.filter((name) => name.endsWith(titleExt)).map((name) => name.slice(0, -titleExt.length));
  for (const id of ids.sort()) {
    if (!titleConversationId.test(id)) continue;
    try {
      const title2 = readCustomTitle(id, dir);
      if (title2 !== "") titles.push([id, title2]);
    } catch (error) {
      errors.push([id, error]);
    }
  }
  return { titles, errors };
}
function resolveTitle(input) {
  const envText = sanitizeTitleText(input.envTitle);
  if (envText !== "") return envText;
  const customText = sanitizeTitleText(input.customTitle);
  if (customText !== "") return customText;
  const title2 = sanitizeTitleText(input.conversationTitle);
  const prompt = sanitizeTitleText(input.firstPrompt);
  const source = input.source ?? "title";
  if (source === "first_prompt") {
    return prompt || title2;
  }
  if (source === "auto") {
    return title2 || prompt;
  }
  if (source === "both") {
    if (title2 !== "" && prompt !== "" && title2 !== prompt) {
      return `${title2} \xB7 ${prompt}`;
    }
    return title2 || prompt;
  }
  return title2;
}

// src/activity.ts
var import_node_fs7 = __toESM(require("node:fs"));
var import_node_os3 = __toESM(require("node:os"));
var import_node_path5 = __toESM(require("node:path"));
var defaultMaxBytes = 2 * 1024 * 1024;
var subagentInitialTailBytes = 64 * 1024;
var subagentMaxBytes = 256 * 1024;
var maxTruncatedStatusBytes = 512 * 1024;
var prefixChunkBytes = 512 * 1024;
var maxPrefixScanBytes = 24 * 1024 * 1024;
var maxEnrichedSubagents = 16;
var maxEnrichedSubagentFiles = 6;
var createdAtRegex = /"created_at"\s*:\s*"([^"]+)"/;
function parseIsoMs(raw) {
  if (typeof raw !== "string" || raw.trim() === "") return void 0;
  const ms = Date.parse(raw);
  return Number.isFinite(ms) ? ms : void 0;
}
function extractCreatedAtMs(line, head = line.slice(0, 260)) {
  const m = head.match(createdAtRegex);
  if (m) return parseIsoMs(m[1]);
  if (line.length <= head.length) return void 0;
  const idx = line.indexOf('"created_at"', Math.max(0, head.length - 16));
  if (idx < 0 || idx > 4096) return void 0;
  const tailMatch = line.slice(idx, idx + 80).match(createdAtRegex);
  return tailMatch ? parseIsoMs(tailMatch[1]) : void 0;
}
function isGenericError(head) {
  return /"status"\s*:\s*"(?:ERROR|INVALID)"/.test(head);
}
function shortenPathsInText(text) {
  return text.replace(/(?:~|\/[A-Za-z0-9._-]+)(?:\/[A-Za-z0-9._-]+)+/g, (match) => {
    const base = import_node_path5.default.basename(match);
    return base || match;
  });
}
var genericSubagentRoles = /* @__PURE__ */ new Set([
  "research",
  "self",
  "worker",
  "agent",
  "subagent",
  "swarm",
  "default",
  "helper"
]);
function isGenericSubagentRole(role) {
  const clean = role.trim().toLowerCase();
  return clean === "" || genericSubagentRoles.has(clean);
}
var genericPromptHeadings = /* @__PURE__ */ new Set([
  "goal",
  "task",
  "objective",
  "context",
  "background",
  "instructions",
  "overview",
  "summary",
  "prompt",
  "requirements",
  "scope",
  "\u76EE\u6807",
  "\u4EFB\u52A1",
  "\u80CC\u666F",
  "\u8BF4\u660E",
  "\u8981\u6C42",
  "\u6982\u89C8"
]);
function stripHeadingSyntax(line) {
  return line.replace(/^#{1,4}\s+/, "").replace(/[:：]\s*$/, "").trim();
}
function extractConcisePromptTitle(prompt) {
  const lines = prompt.split(/\r?\n/).map((l) => l.trim()).filter((l) => l !== "" && !l.startsWith("```"));
  if (lines.length === 0) return "";
  const heading = lines.find((l) => {
    if (!/^#{1,4}\s+\S/.test(l)) return false;
    const text = stripHeadingSyntax(l).toLowerCase();
    return text !== "" && !genericPromptHeadings.has(text);
  });
  const firstMeaningful = lines.find((l) => {
    const text = stripHeadingSyntax(l).toLowerCase();
    return text !== "" && !genericPromptHeadings.has(text);
  });
  const raw = heading ? heading.replace(/^#{1,4}\s+/, "") : (firstMeaningful ?? lines[0]).replace(/^#{1,4}\s+/, "");
  let cleaned = shortenPathsInText(raw.replace(/https?:\/\/(?:www\.)?/gi, ""));
  cleaned = cleaned.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1");
  cleaned = cleaned.split(/(?:[。；]|(?:\.\s+|;\s+))/)[0] ?? cleaned;
  cleaned = cleaned.replace(/^[-*•]\s+/, "").replace(/^(?:(?:task|goal|objective)\s*:\s*|(?:任务|目标)[：:]\s*)/i, "").replace(/^(?:please\s+|you\s+own\s+|your\s+task\s+is\s+(?:to\s+)?|帮我|请你?|麻烦)/i, "").replace(/^[-*•]\s+/, "");
  return sanitizeTitleText(cleaned);
}
function buildSubagentTitle(role, typeName, prompt) {
  const cleanRole = sanitizeTitleText(role);
  const cleanType = sanitizeTitleText(typeName);
  if (cleanRole && !genericSubagentRoles.has(cleanRole.toLowerCase())) {
    return cleanRole;
  }
  const promptTitle = extractConcisePromptTitle(prompt);
  return promptTitle || cleanRole || cleanType || "subagent";
}
var aliasSubagentModels = /* @__PURE__ */ new Set(["inherit", "flash_lite", "flash-lite", "flash", "pro"]);
function needsConcreteSubagentModel(model) {
  const clean = model?.trim().toLowerCase() ?? "";
  return clean === "" || aliasSubagentModels.has(clean);
}
function extractSubagentModelFromTail(transcriptText) {
  const lines = transcriptText.split("\n");
  for (let i = lines.length - 1; i >= 0; i -= 1) {
    const line = lines[i];
    if (line.length < 10) continue;
    const head = line.slice(0, 260);
    if (!/"type"\s*:\s*"PLANNER_RESPONSE"/.test(head)) continue;
    let entry;
    try {
      entry = JSON.parse(line);
    } catch {
      continue;
    }
    if (typeof entry.model === "string" && entry.model.trim() !== "") {
      return entry.model.trim();
    }
  }
  return void 0;
}
function readSubagentModel(filePath) {
  let fd;
  try {
    fd = import_node_fs7.default.openSync(filePath, "r");
    const stat = import_node_fs7.default.fstatSync(fd);
    if (stat.size <= 0) return void 0;
    const readTailFromFd = (windowBytes) => {
      const readSize = Math.min(stat.size, windowBytes);
      const startOffset = stat.size - readSize;
      const buf = Buffer.allocUnsafe(readSize);
      const bytesRead = import_node_fs7.default.readSync(fd, buf, 0, readSize, startOffset);
      if (bytesRead <= 0) return "";
      const text = buf.toString("utf8", 0, bytesRead);
      if (startOffset > 0) {
        const nl = text.indexOf("\n");
        return nl >= 0 ? text.slice(nl + 1) : "";
      }
      return text;
    };
    const initialText = readTailFromFd(subagentInitialTailBytes);
    const model = initialText ? extractSubagentModelFromTail(initialText) : void 0;
    if (model !== void 0 || stat.size <= subagentInitialTailBytes) {
      return model;
    }
    const widerText = readTailFromFd(subagentMaxBytes);
    return widerText ? extractSubagentModelFromTail(widerText) : void 0;
  } catch {
    return void 0;
  } finally {
    if (fd !== void 0) {
      try {
        import_node_fs7.default.closeSync(fd);
      } catch {
      }
    }
  }
}
var friendlyToolNames = /* @__PURE__ */ new Map([
  ["run_command", "Bash"],
  ["read_file", "Read"],
  ["view_file", "Read"],
  ["edit_file", "Edit"],
  ["replace_file_content", "Edit"],
  ["multi_replace_file_content", "Edit"],
  ["write_file", "Write"],
  ["write_to_file", "Write"],
  ["search_web", "WebSearch"],
  ["read_url_content", "WebFetch"],
  ["grep_search", "Grep"],
  ["find_by_name", "Glob"],
  ["list_dir", "List"],
  ["invoke_subagent", "Agent"],
  ["define_subagent", "Agent"],
  ["manage_subagents", "Agent"],
  ["manage_task", "Task"],
  ["ask_question", "Ask"],
  ["run_workflow", "Workflow"],
  ["schedule", "Schedule"],
  ["swarm", "Swarm"],
  ["read_board", "Board"],
  ["post_message", "Post"],
  ["swarm_wait", "SwarmWait"],
  ["send_message", "Msg"],
  ["call_mcp_tool", "MCP"],
  ["list_resources", "MCP:resources"],
  ["read_resource", "MCP:resource"]
]);
var skillPathRegex = /(?:^|[/\\])skills[/\\]([^/\\]+)[/\\]SKILL\.md$/i;
var truncatedMarkerRegex = /\r?\n<truncated \d+ bytes>\s*$/;
var validJsonStringPrefix = /^((?:[^"\\\u0000-\u001f]|\\(?:["\\/bfnrt]|u[0-9a-fA-F]{4}))*)/;
function decodeTruncatedJsonString(trimmed) {
  if (!trimmed.startsWith('"')) return null;
  const hasMarker = truncatedMarkerRegex.test(trimmed);
  const body = (hasMarker ? trimmed.replace(truncatedMarkerRegex, "") : trimmed).slice(1);
  if (!hasMarker && body.endsWith('"')) return null;
  const match = body.match(validJsonStringPrefix);
  if (!match || match[1].length === 0) return null;
  try {
    const decoded = JSON.parse(`"${match[1]}"`);
    return decoded.replace(/\uFFFD+$/, "");
  } catch {
    return null;
  }
}
function decodeArg(value) {
  if (typeof value !== "string") return value;
  const trimmed = value.trim();
  if (trimmed === "") return "";
  const first = trimmed[0];
  if (first === '"' || first === "[" || first === "{" || trimmed === "true" || trimmed === "false" || trimmed === "null" || /^-?\d/.test(trimmed)) {
    try {
      return JSON.parse(trimmed);
    } catch {
      if (first === '"') {
        const recovered = decodeTruncatedJsonString(trimmed);
        if (recovered !== null) return recovered;
      }
      return value;
    }
  }
  return value;
}
function stringArg(args, keys) {
  if (!args) return "";
  for (const key of keys) {
    if (!(key in args)) continue;
    const decoded = decodeArg(args[key]);
    if (typeof decoded === "string" && decoded.trim() !== "") {
      return decoded.trim();
    }
  }
  return "";
}
function extractMcpServer(rawName, knownServers = [], args) {
  const clean = rawName.replace(/^default_api:/, "");
  if (clean === "call_mcp_tool" || clean === "list_resources" || clean === "read_resource") {
    const server = sanitizeTitleText(stringArg(args, ["ServerName", "server_name", "serverName"]));
    return server || null;
  }
  const doubleUnderscore = clean.match(/^mcp__([^_]+)__.+$/);
  if (doubleUnderscore && doubleUnderscore[1]) {
    return doubleUnderscore[1];
  }
  const singleUnderscore = clean.match(/^mcp_([^_]+)_.+$/);
  if (singleUnderscore && singleUnderscore[1]) {
    return singleUnderscore[1];
  }
  const colonSplit = clean.match(/^([A-Za-z0-9][A-Za-z0-9._-]{0,63}):[A-Za-z0-9._-]+$/);
  if (colonSplit && colonSplit[1] && colonSplit[1] !== "default_api") {
    return colonSplit[1];
  }
  for (const server of knownServers) {
    const normalized = server.replace(/[^A-Za-z0-9]/g, "_");
    if (clean.startsWith(`${server}_`) || clean.startsWith(`${server}:`) || clean.startsWith(`${server}.`) || normalized !== "" && clean.startsWith(`mcp_${normalized}_`) || normalized !== "" && clean.startsWith(`${normalized}_`)) {
      return server;
    }
  }
  return null;
}
function compactMcpToolLabel(server, tool) {
  const cleanServer = sanitizeTitleText(server);
  const cleanTool = sanitizeTitleText(tool);
  if (!cleanServer) return cleanTool || "MCP";
  if (!cleanTool) return cleanServer;
  const lowTool = cleanTool.toLowerCase();
  const normServer = cleanServer.toLowerCase().replace(/[^a-z0-9]+/g, "_");
  for (const prefix of [`${cleanServer.toLowerCase()}_`, `${cleanServer.toLowerCase()}-`, `${cleanServer.toLowerCase()}:`, `${normServer}_`]) {
    if (prefix.length > 1 && lowTool.startsWith(prefix) && cleanTool.length > prefix.length) {
      return `${cleanServer}:${cleanTool.slice(prefix.length)}`;
    }
  }
  return `${cleanServer}:${cleanTool}`;
}
function displayToolName(rawName, knownServers = [], args) {
  const clean = rawName.replace(/^default_api:/, "");
  if (clean === "call_mcp_tool") {
    const server = stringArg(args, ["ServerName", "server_name", "serverName"]);
    const tool = stringArg(args, ["ToolName", "tool_name", "toolName"]);
    if (server || tool) return compactMcpToolLabel(server, tool);
    return "MCP";
  }
  if (clean === "list_resources") {
    const server = sanitizeTitleText(stringArg(args, ["ServerName", "server_name", "serverName"]));
    return server ? `${server}:resources` : "MCP:resources";
  }
  if (clean === "read_resource") {
    const server = sanitizeTitleText(stringArg(args, ["ServerName", "server_name", "serverName"]));
    return server ? `${server}:resource` : "MCP:resource";
  }
  const known = friendlyToolNames.get(clean);
  if (known) return known;
  const mcpServer = extractMcpServer(clean, knownServers, args);
  if (mcpServer) {
    const prefixPatterns = [
      `mcp__${mcpServer}__`,
      `mcp_${mcpServer}_`,
      `${mcpServer}:`,
      `${mcpServer}_`,
      `${mcpServer}.`
    ];
    for (const prefix of prefixPatterns) {
      if (clean.startsWith(prefix) && clean.length > prefix.length) {
        return `${mcpServer}:${clean.slice(prefix.length)}`;
      }
    }
    return mcpServer;
  }
  return clean;
}
function summarizeCommand(commandLine) {
  const clean = sanitizeTitleText(commandLine);
  if (!clean) return "";
  const withoutCd = clean.replace(/^cd\s+\S+\s*&&\s*/, "");
  const firstClause = withoutCd.split(/\s*(?:&&|\|\||;|\|)\s*/)[0] ?? withoutCd;
  const tokens = firstClause.split(/\s+/).filter(Boolean);
  let i = 0;
  while (i < tokens.length && /^[A-Za-z_][A-Za-z0-9_]*=/.test(tokens[i])) {
    i += 1;
  }
  const cmd = tokens[i] ? import_node_path5.default.basename(tokens[i]) : "";
  const arg = tokens[i + 1] && !tokens[i + 1].startsWith("-") && !tokens[i + 1].includes("/") ? tokens[i + 1] : "";
  return sanitizeTitleText(arg ? `${cmd} ${arg}` : cmd);
}
function extractToolTarget(rawName, args) {
  if (!args) return "";
  const clean = rawName.replace(/^default_api:/, "");
  if (clean === "read_file" || clean === "view_file" || clean === "edit_file" || clean === "write_file" || clean === "write_to_file" || clean === "replace_file_content" || clean === "multi_replace_file_content") {
    const p = stringArg(args, ["Path", "path", "TargetFile", "AbsolutePath"]);
    if (!p) return "";
    const skillMatch = p.match(skillPathRegex);
    if (skillMatch && skillMatch[1]) return `${skillMatch[1]}/SKILL.md`;
    return sanitizeTitleText(import_node_path5.default.basename(p));
  }
  if (clean === "run_command") {
    const summary = stringArg(args, ["toolSummary"]);
    if (summary) return sanitizeTitleText(summary);
    const cmd = stringArg(args, ["CommandLine", "command"]);
    return cmd ? summarizeCommand(cmd) : "";
  }
  if (clean === "search_web") {
    return sanitizeTitleText(stringArg(args, ["query", "Query"]));
  }
  if (clean === "grep_search") {
    return sanitizeTitleText(stringArg(args, ["Query", "query", "pattern"]));
  }
  if (clean === "find_by_name") {
    return sanitizeTitleText(stringArg(args, ["Pattern", "pattern"]));
  }
  if (clean === "invoke_subagent") {
    return sanitizeTitleText(stringArg(args, ["Role", "TypeName"]));
  }
  if (clean === "manage_task") {
    return sanitizeTitleText(stringArg(args, ["Action"]));
  }
  if (clean === "manage_subagents") {
    return sanitizeTitleText(stringArg(args, ["Action", "action"]));
  }
  if (clean === "read_board") {
    const seqs = decodeArg(args.seqs);
    if (Array.isArray(seqs) && seqs.length > 0) {
      const nums = seqs.filter((n) => typeof n === "number" || typeof n === "string").slice(0, 3).map((n) => `#${String(n).trim()}`);
      if (nums.length > 0) return sanitizeTitleText(nums.join(","));
    }
    const since = decodeArg(args.since);
    if (typeof since === "number" && Number.isFinite(since)) return `>#${Math.trunc(since)}`;
    if (typeof since === "string" && since.trim() !== "") return sanitizeTitleText(`>#${since.trim()}`);
    if (decodeArg(args.status) === true) return "status";
    return "";
  }
  if (clean === "swarm_wait") {
    const since = decodeArg(args.since);
    const mentionsOnly = decodeArg(args.mentions_only) === true;
    let base = "";
    if (typeof since === "number" && Number.isFinite(since)) base = `>#${Math.trunc(since)}`;
    else if (typeof since === "string" && since.trim() !== "") base = `>#${since.trim()}`;
    if (base) return sanitizeTitleText(mentionsOnly ? `${base} @` : base);
    return mentionsOnly ? "@" : "";
  }
  if (clean === "post_message") {
    const text = stringArg(args, ["text", "Text"]);
    if (!text) return "";
    const mentionMatch = text.match(/^(@[A-Za-z0-9._-]+(?:\s+@[A-Za-z0-9._-]+)?)/);
    if (mentionMatch && mentionMatch[1]) {
      return sanitizeTitleText(mentionMatch[1]);
    }
    const firstLine = sanitizeTitleText(text.split(/\r?\n/)[0] ?? text);
    return firstLine.length > 24 ? `${firstLine.slice(0, 23)}\u2026` : firstLine;
  }
  if (clean === "schedule") {
    const dur = decodeArg(args.DurationSeconds ?? args.duration_seconds);
    if (typeof dur === "number" && Number.isFinite(dur) && dur > 0) {
      const secs = Math.round(dur);
      if (secs >= 3600 && secs % 3600 === 0) return `${secs / 3600}h`;
      if (secs >= 60 && secs % 60 === 0) return `${secs / 60}m`;
      return `${secs}s`;
    }
    const cron = stringArg(args, ["CronExpression", "cron_expression"]);
    if (cron) return sanitizeTitleText(cron);
    return "";
  }
  if (clean === "swarm") {
    const action = sanitizeTitleText(stringArg(args, ["action"]));
    const name = sanitizeTitleText(stringArg(args, ["name"]));
    return sanitizeTitleText([action, name].filter(Boolean).join(" "));
  }
  if (clean === "send_message") {
    const recipient = sanitizeTitleText(stringArg(args, ["Recipient", "recipient"]));
    if (!recipient) return "";
    return /^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(recipient) ? recipient.slice(0, 8) : recipient;
  }
  if (clean === "read_resource") {
    const uri = sanitizeTitleText(stringArg(args, ["Uri", "uri"]));
    return uri ? shortenPathsInText(uri) : "";
  }
  return "";
}
function extractSkillFromToolCall(rawName, args) {
  const clean = rawName.replace(/^default_api:/, "");
  if (clean !== "read_file" && clean !== "view_file") return null;
  const p = stringArg(args, ["Path", "path", "AbsolutePath"]);
  if (!p) return null;
  const match = p.match(skillPathRegex);
  return match && match[1] ? sanitizeTitleText(match[1]) : null;
}
function normalizeStepStatus(raw) {
  if (raw === "done" || raw === "in_progress" || raw === "pending" || raw === "skipped" || raw === "failed") {
    return raw;
  }
  return "pending";
}
function parseUpdateSteps(args) {
  if (!args || !("steps" in args)) return null;
  const decoded = decodeArg(args.steps);
  if (!Array.isArray(decoded) || decoded.length === 0) return null;
  let done = 0;
  let current = "";
  let firstPending = "";
  const items = [];
  for (const item of decoded) {
    if (item === null || typeof item !== "object" || Array.isArray(item)) continue;
    const rec = item;
    const title2 = sanitizeTitleText(rec.title);
    const status = normalizeStepStatus(rec.status);
    if (!title2) continue;
    items.push({ title: title2, status });
    if (status === "done" || status === "skipped") {
      done += 1;
    } else if (status === "in_progress" && !current) {
      current = title2;
    } else if (status === "pending" && !firstPending) {
      firstPending = title2;
    }
  }
  if (items.length === 0) return null;
  return {
    done,
    total: items.length,
    current: current || (done < items.length ? firstPending : void 0) || void 0,
    items
  };
}
function readTailWithOffset(filePath, maxBytes) {
  let fd;
  try {
    fd = import_node_fs7.default.openSync(filePath, "r");
    const stat = import_node_fs7.default.fstatSync(fd);
    if (stat.size <= 0) return null;
    const readSize = Math.min(stat.size, maxBytes);
    const startOffset = stat.size - readSize;
    const buf = Buffer.allocUnsafe(readSize);
    const bytesRead = import_node_fs7.default.readSync(fd, buf, 0, readSize, startOffset);
    if (bytesRead <= 0) return null;
    const view = bytesRead === readSize ? buf : buf.subarray(0, bytesRead);
    if (startOffset > 0) {
      const nlByte = view.indexOf(10);
      if (nlByte < 0) {
        return { text: "", fileSize: stat.size, tailAlignedOffset: startOffset + bytesRead };
      }
      return {
        text: view.toString("utf8", nlByte + 1),
        fileSize: stat.size,
        tailAlignedOffset: startOffset + nlByte + 1
      };
    }
    return {
      text: view.toString("utf8"),
      fileSize: stat.size,
      tailAlignedOffset: 0
    };
  } catch {
    return null;
  } finally {
    if (fd !== void 0) {
      try {
        import_node_fs7.default.closeSync(fd);
      } catch {
      }
    }
  }
}
var maxPrefixSubagents = 128;
function trimPrefixMap(map) {
  const keys = Object.keys(map);
  if (keys.length <= maxPrefixSubagents) return map;
  const trimmed = {};
  for (const key of keys.slice(-maxPrefixSubagents)) {
    trimmed[key] = map[key];
  }
  return trimmed;
}
function defaultPrefixCacheDir(homedir = import_node_os3.default.homedir()) {
  const xdg = process.env.XDG_CACHE_HOME;
  if (xdg && import_node_path5.default.isAbsolute(xdg)) {
    return import_node_path5.default.join(xdg, "agy-hud", "activity-index");
  }
  return homedir ? import_node_path5.default.join(homedir, ".cache", "agy-hud", "activity-index") : "";
}
function loadPrefixCache(cachePath) {
  try {
    const parsed = JSON.parse(import_node_fs7.default.readFileSync(cachePath, "utf8"));
    if (parsed && parsed.v === 3 && typeof parsed.offset === "number" && Number.isFinite(parsed.offset) && parsed.offset >= 0 && Array.isArray(parsed.skills) && Array.isArray(parsed.mcps) && parsed.subagentsByRole && typeof parsed.subagentsByRole === "object" && parsed.subagentsById && typeof parsed.subagentsById === "object") {
      return {
        v: 3,
        offset: Math.trunc(parsed.offset),
        skills: parsed.skills.filter((s) => typeof s === "string"),
        mcps: parsed.mcps.filter((s) => typeof s === "string"),
        subagentsByRole: parsed.subagentsByRole,
        subagentsById: parsed.subagentsById
      };
    }
  } catch {
  }
  return null;
}
var staleTmpMs = 5 * 60 * 1e3;
function sweepStaleTmpInDir(dirPath) {
  try {
    const cutoff = Date.now() - staleTmpMs;
    for (const entry of import_node_fs7.default.readdirSync(dirPath)) {
      if (!entry.endsWith(".tmp")) continue;
      const fullPath = import_node_path5.default.join(dirPath, entry);
      try {
        if (import_node_fs7.default.statSync(fullPath).mtimeMs < cutoff) {
          import_node_fs7.default.unlinkSync(fullPath);
        }
      } catch {
      }
    }
  } catch {
  }
}
function savePrefixCache(cachePath, data) {
  const dirPath = import_node_path5.default.dirname(cachePath);
  const tmpPath = `${cachePath}.${process.pid}.${Math.random().toString(36).slice(2, 8)}.tmp`;
  try {
    import_node_fs7.default.mkdirSync(dirPath, { recursive: true, mode: 448 });
    import_node_fs7.default.writeFileSync(tmpPath, JSON.stringify(data), { encoding: "utf8", mode: 384 });
    import_node_fs7.default.renameSync(tmpPath, cachePath);
    sweepStaleTmpInDir(dirPath);
  } catch {
    try {
      import_node_fs7.default.unlinkSync(tmpPath);
    } catch {
    }
  }
}
var prefixNeedles = [
  Buffer.from("SKILL.md"),
  Buffer.from("conversation_id"),
  Buffer.from("conversationId"),
  Buffer.from("invoke_subagent"),
  Buffer.from("mcp_"),
  Buffer.from("_resource"),
  Buffer.from('"CHECKPOINT"')
];
function extractPrefixLineMetadata(line, knownServers, skillSet, mcpSet, subagentsByRole, subagentsById, pendingInvokes) {
  if (line.length < 10) return;
  const head = line.slice(0, 260);
  if (/"type"\s*:\s*"CHECKPOINT"/.test(head)) {
    skillSet.clear();
    mcpSet.clear();
    pendingInvokes.length = 0;
    return;
  }
  if (/"type"\s*:\s*"PLANNER_RESPONSE"/.test(head)) {
    pendingInvokes.length = 0;
    if (!line.includes('"tool_calls"')) return;
    let entry;
    try {
      entry = JSON.parse(line);
    } catch {
      return;
    }
    if (!Array.isArray(entry.tool_calls)) return;
    const createdAtMs = parseIsoMs(entry.created_at);
    for (const item of entry.tool_calls) {
      if (!item || typeof item !== "object" || Array.isArray(item)) continue;
      const tc = item;
      const rawName = typeof tc.name === "string" ? tc.name.replace(/^default_api:/, "") : "";
      if (!rawName) continue;
      const skill = extractSkillFromToolCall(rawName, tc.args);
      if (skill) skillSet.add(skill);
      const mcp = extractMcpServer(rawName, knownServers, tc.args);
      if (mcp) mcpSet.add(mcp);
      if (rawName === "invoke_subagent") {
        const role = sanitizeTitleText(stringArg(tc.args, ["Role", "role"]));
        const typeName = sanitizeTitleText(stringArg(tc.args, ["TypeName", "type_name"])) || void 0;
        const prompt = stringArg(tc.args, ["Prompt", "prompt"]);
        const reqModel = sanitizeTitleText(stringArg(tc.args, ["Model", "model"]));
        const resolvedRole = role || buildSubagentTitle(role, typeName ?? "", prompt);
        pendingInvokes.push({
          role: resolvedRole,
          typeName,
          model: reqModel && reqModel.toLowerCase() !== "inherit" ? reqModel : void 0,
          startedAtMs: createdAtMs
        });
      }
    }
    return;
  }
  if (!/"type"\s*:\s*"GENERIC"/.test(head)) return;
  if (isGenericError(head)) {
    if (pendingInvokes.length > 0 && !line.includes("no edits were applied") && !line.includes("Command exited")) {
      const idx = pendingInvokes.findIndex((p) => p.role && line.includes(p.role));
      if (idx >= 0) pendingInvokes.splice(idx, 1);
      else pendingInvokes.shift();
    }
    return;
  }
  if (line.includes("conversationId") && line.includes("Created the following subagent")) {
    const idMatch = line.match(/conversationId\\*"\s*:\s*\\*"([0-9A-Za-z_-]{1,128})/);
    if (idMatch && idMatch[1] && safeConversationId.test(idMatch[1])) {
      const convId = idMatch[1];
      const inv = pendingInvokes.shift();
      const ts = extractCreatedAtMs(line, head) ?? inv?.startedAtMs;
      if (inv && inv.role) {
        const record2 = {
          id: convId,
          role: inv.role,
          typeName: inv.typeName,
          model: inv.model,
          startedAtMs: ts
        };
        subagentsById[convId] = record2;
        subagentsByRole[inv.role.toLowerCase()] = record2;
      }
    }
    return;
  }
  if (line.length < 65536 && line.includes("conversation_id") && (line.includes('\\"status\\":\\"added\\"') || line.includes('\\"status\\": \\"added\\"'))) {
    const parsed = parseGenericJsonContent(line);
    if (!parsed || parsed.obj.status !== "added") return;
    const entries = Array.isArray(parsed.obj.workers) ? parsed.obj.workers.filter((w) => Boolean(w && typeof w === "object")) : Array.isArray(parsed.obj.members) ? parsed.obj.members.filter((w) => Boolean(w && typeof w === "object")) : [parsed.obj];
    for (const rec of entries) {
      const workerName = sanitizeTitleText(typeof rec.name === "string" ? rec.name : "");
      const convId = typeof rec.conversation_id === "string" ? rec.conversation_id.trim() : "";
      const modelVal = sanitizeTitleText(
        typeof rec.model_display_name === "string" && rec.model_display_name || (typeof rec.model === "string" ? rec.model : "")
      );
      if (!workerName) continue;
      const key = workerName.toLowerCase();
      const prev = subagentsByRole[key] ?? {};
      const record2 = {
        id: convId && safeConversationId.test(convId) ? convId : prev.id,
        role: workerName,
        typeName: "swarm",
        model: modelVal && modelVal.toLowerCase() !== "inherit" ? modelVal : prev.model,
        startedAtMs: parsed.createdAtMs ?? prev.startedAtMs
      };
      subagentsByRole[key] = record2;
      if (record2.id) {
        subagentsById[record2.id] = record2;
      }
    }
  }
}
function readPrefixIndex(transcriptPath, conversationId, prefixEnd, knownServers, homedir, prefixCacheDirOpt) {
  if (prefixEnd <= 0) return null;
  const cacheDir = prefixCacheDirOpt !== void 0 ? prefixCacheDirOpt : defaultPrefixCacheDir(homedir);
  const cachePath = cacheDir && safeConversationId.test(conversationId) ? import_node_path5.default.join(cacheDir, `${conversationId}.json`) : "";
  const cached = cachePath ? loadPrefixCache(cachePath) : null;
  const canReuse = cached !== null && cached.offset <= prefixEnd;
  const skillSet = new Set(canReuse ? cached.skills : []);
  const mcpSet = new Set(canReuse ? cached.mcps : []);
  const subagentsByRole = canReuse ? { ...cached.subagentsByRole } : {};
  const subagentsById = canReuse ? { ...cached.subagentsById } : {};
  const pendingInvokes = [];
  let scanStart = canReuse ? cached.offset : 0;
  if (prefixEnd - scanStart > maxPrefixScanBytes) {
    scanStart = prefixEnd - maxPrefixScanBytes;
  }
  if (scanStart < prefixEnd) {
    let fd;
    try {
      fd = import_node_fs7.default.openSync(transcriptPath, "r");
      const buf = Buffer.allocUnsafe(prefixChunkBytes);
      let pos = scanStart;
      if (pos > 0 && !canReuse) {
        const alignLen = Math.min(64 * 1024, prefixEnd - pos);
        const alignRead = import_node_fs7.default.readSync(fd, buf, 0, alignLen, pos);
        const firstNl = alignRead > 0 ? buf.subarray(0, alignRead).indexOf(10) : -1;
        if (firstNl >= 0) pos += firstNl + 1;
      }
      while (pos < prefixEnd) {
        const remaining = prefixEnd - pos;
        const toRead = Math.min(prefixChunkBytes, remaining);
        const bytesRead = import_node_fs7.default.readSync(fd, buf, 0, toRead, pos);
        if (bytesRead <= 0) break;
        const view = bytesRead === prefixChunkBytes ? buf : buf.subarray(0, bytesRead);
        let effectiveEnd = bytesRead;
        if (pos + bytesRead < prefixEnd) {
          const lastNl = view.lastIndexOf(10);
          if (lastNl >= 0) {
            effectiveEnd = lastNl + 1;
          }
        }
        const slice = effectiveEnd === bytesRead ? view : view.subarray(0, effectiveEnd);
        const matchedLines = /* @__PURE__ */ new Map();
        for (const needle of prefixNeedles) {
          let hit = slice.indexOf(needle);
          while (hit >= 0) {
            const lineStart = slice.lastIndexOf(10, hit) + 1;
            if (!matchedLines.has(lineStart)) {
              const nextNl = slice.indexOf(10, hit);
              const lineEnd = nextNl >= 0 ? nextNl : slice.length;
              if (lineEnd > lineStart && lineEnd - lineStart < 256 * 1024) {
                matchedLines.set(lineStart, lineEnd);
              }
            }
            hit = slice.indexOf(needle, hit + needle.length);
          }
        }
        const orderedStarts = [...matchedLines.keys()].sort((a, b) => a - b);
        for (const lineStart of orderedStarts) {
          const lineEnd = matchedLines.get(lineStart);
          extractPrefixLineMetadata(
            slice.toString("utf8", lineStart, lineEnd),
            knownServers,
            skillSet,
            mcpSet,
            subagentsByRole,
            subagentsById,
            pendingInvokes
          );
        }
        pos += effectiveEnd;
      }
    } catch {
    } finally {
      if (fd !== void 0) {
        try {
          import_node_fs7.default.closeSync(fd);
        } catch {
        }
      }
    }
  }
  const nextIndex = {
    v: 3,
    offset: prefixEnd,
    skills: [...skillSet],
    mcps: [...mcpSet],
    subagentsByRole: trimPrefixMap(subagentsByRole),
    subagentsById: trimPrefixMap(subagentsById)
  };
  if (cachePath && (!canReuse || cached.offset !== prefixEnd)) {
    savePrefixCache(cachePath, nextIndex);
  }
  return nextIndex;
}
function parseGenericJsonArrayEntries(line) {
  let entry;
  try {
    entry = JSON.parse(line);
  } catch {
    return null;
  }
  if (typeof entry.content !== "string") return null;
  const arrIdx = entry.content.indexOf("[");
  if (arrIdx < 0) return null;
  const raw = entry.content.slice(arrIdx);
  const createdAtMs = parseIsoMs(entry.created_at);
  try {
    const parsed = JSON.parse(raw.trim());
    if (Array.isArray(parsed)) {
      return {
        entries: parsed.filter((item) => Boolean(item && typeof item === "object" && !Array.isArray(item))),
        createdAtMs
      };
    }
  } catch {
  }
  const entries = [];
  let inString = false;
  let escaped = false;
  let depth = 0;
  let objStart = -1;
  for (let i = 1; i < raw.length; i += 1) {
    const ch = raw[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
    } else if (ch === "{") {
      if (depth === 0) objStart = i;
      depth += 1;
    } else if (ch === "}") {
      depth -= 1;
      if (depth === 0 && objStart >= 0) {
        try {
          const obj = JSON.parse(raw.slice(objStart, i + 1));
          if (obj && typeof obj === "object" && !Array.isArray(obj)) {
            entries.push(obj);
          }
        } catch {
        }
        objStart = -1;
      } else if (depth < 0) {
        break;
      }
    }
  }
  return entries.length > 0 ? { entries, createdAtMs } : null;
}
function mapManagedSubagentState(rawState) {
  const st = typeof rawState === "string" ? rawState.trim().toLowerCase() : "";
  if (st === "running" || st === "working" || st === "thinking" || st === "tool_use" || st === "in_progress" || st === "waiting_for_dependents") {
    return "running";
  }
  if (st === "failed" || st === "error") {
    return "failed";
  }
  return "completed";
}
function applyManagedSubagentsSnapshot(entries, createdAtMs, turnIndex, trackedSubagents, subagentById, managedMetaById) {
  for (const rec of entries) {
    const convId = typeof rec.conversationId === "string" ? rec.conversationId.trim() : "";
    if (!convId || !safeConversationId.test(convId)) continue;
    const role = sanitizeTitleText(typeof rec.role === "string" ? rec.role : "");
    const typeName = sanitizeTitleText(typeof rec.type === "string" ? rec.type : "") || void 0;
    if (role) {
      managedMetaById.set(convId, { role, typeName });
    }
    const mappedStatus = mapManagedSubagentState(rec.state);
    let targetSub = subagentById.get(convId);
    if (!targetSub) {
      if (mappedStatus !== "running" && mappedStatus !== "failed") continue;
      const resolvedRole = role || typeName || "subagent";
      targetSub = {
        id: convId,
        role: resolvedRole,
        typeName,
        title: resolvedRole,
        status: mappedStatus,
        startedAtMs: parseIsoMs(rec.lastStepTime) ?? createdAtMs,
        turnIndex
      };
      trackedSubagents.push(targetSub);
      subagentById.set(convId, targetSub);
    } else {
      if (role && !targetSub.role) {
        targetSub.role = role;
        targetSub.title = role;
      }
      if (typeName && !targetSub.typeName) {
        targetSub.typeName = typeName;
      }
      targetSub.status = mappedStatus;
      if (mappedStatus === "running") {
        targetSub.endedAtMs = void 0;
      } else if (mappedStatus === "completed" && targetSub.endedAtMs === void 0 && createdAtMs !== void 0) {
        targetSub.endedAtMs = createdAtMs;
      }
    }
  }
}
function parseGenericJsonContent(line) {
  let entry;
  try {
    entry = JSON.parse(line);
  } catch {
    return null;
  }
  if (typeof entry.content !== "string") return null;
  const idx = entry.content.indexOf("{");
  if (idx < 0) return null;
  try {
    const parsed = JSON.parse(entry.content.slice(idx).trim());
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    return {
      obj: parsed,
      createdAtMs: parseIsoMs(entry.created_at)
    };
  } catch {
    return null;
  }
}
function extractTruncatedOutputPath(line) {
  const m = line.match(/file:\/\/([^\s\\"]+?output\.txt)/);
  if (!m || !m[1]) return "";
  try {
    return decodeURIComponent(m[1]);
  } catch {
    return m[1];
  }
}
function applySwarmMembersSnapshot(members, createdAtMs, turnIndex, trackedSubagents, subagentById) {
  for (const item of members) {
    if (!item || typeof item !== "object") continue;
    const rec = item;
    const memberName = sanitizeTitleText(typeof rec.name === "string" ? rec.name : "");
    if (!memberName || memberName.toLowerCase() === "coordinator") continue;
    const stateStr = typeof rec.state === "string" ? rec.state.trim().toLowerCase() : "";
    const isKilled = stateStr === "killed" || rec.killed === true;
    const mappedStatus = stateStr === "working" || stateStr === "running" ? "running" : stateStr === "failed" || stateStr === "error" ? "failed" : "completed";
    const modelVal = sanitizeTitleText(
      typeof rec.model_display_name === "string" && rec.model_display_name || (typeof rec.model === "string" ? rec.model : "")
    );
    const convId = typeof rec.conversation_id === "string" ? rec.conversation_id.trim() : "";
    const targetKey = memberName.toLowerCase();
    let targetSub = [...trackedSubagents].reverse().find(
      (s) => s.typeName === "swarm" && s.role.toLowerCase() === targetKey
    );
    if (!targetSub) {
      if (isKilled) continue;
      targetSub = {
        role: memberName,
        typeName: "swarm",
        title: memberName,
        status: mappedStatus,
        turnIndex
      };
      trackedSubagents.push(targetSub);
    } else {
      targetSub.status = mappedStatus;
      if (mappedStatus === "completed" && targetSub.endedAtMs === void 0 && createdAtMs !== void 0) {
        targetSub.endedAtMs = createdAtMs;
      }
    }
    if (modelVal && modelVal.toLowerCase() !== "inherit") {
      targetSub.model = modelVal;
    }
    if (convId && !targetSub.id && safeConversationId.test(convId)) {
      targetSub.id = convId;
      subagentById.set(convId, targetSub);
    }
  }
}
function selectTopSubagents(trackedSubagents, turnIndex) {
  const namedSubagents = trackedSubagents.filter((s) => s.role !== "");
  let chosen;
  if (namedSubagents.length <= maxEnrichedSubagents) {
    chosen = namedSubagents;
  } else {
    const keepIndices = /* @__PURE__ */ new Set();
    for (let i = namedSubagents.length - 1; i >= 0 && keepIndices.size < maxEnrichedSubagents; i -= 1) {
      const st = namedSubagents[i].status;
      if (st === "running" || st === "failed") {
        keepIndices.add(i);
      }
    }
    for (let i = namedSubagents.length - 1; i >= 0 && keepIndices.size < maxEnrichedSubagents; i -= 1) {
      keepIndices.add(i);
    }
    chosen = [...keepIndices].sort((a, b) => a - b).map((i) => namedSubagents[i]);
  }
  return chosen.map(({ turnIndex: ti, ...rest }) => ({
    ...rest,
    inCurrentTurn: ti === turnIndex || rest.status === "running"
  }));
}
function parseTranscriptActivityInternal(text, opts = {}) {
  const knownServers = opts.knownMcpServers ?? [];
  const toolsScope = opts.toolsScope ?? "turn";
  const counts = /* @__PURE__ */ new Map();
  const skillSet = /* @__PURE__ */ new Set();
  const mcpSet = /* @__PURE__ */ new Set();
  let latestSteps = null;
  let turnIndex = 0;
  const trackedSubagents = [];
  const subagentById = /* @__PURE__ */ new Map();
  const managedMetaById = /* @__PURE__ */ new Map();
  let latestTruncatedStatus = null;
  let sawCheckpoint = false;
  const resetFinishedSteps = () => {
    if (latestSteps !== null && latestSteps.done >= latestSteps.total) {
      latestSteps = null;
    }
  };
  let pendingBatch = [];
  let completedInBatch = 0;
  const removeTrackedSubagents = (targets) => {
    const targetSet = new Set(targets);
    for (let i = trackedSubagents.length - 1; i >= 0; i -= 1) {
      if (targetSet.has(trackedSubagents[i])) {
        const removed = trackedSubagents[i];
        if (removed.id && subagentById.get(removed.id) === removed) {
          subagentById.delete(removed.id);
        }
        trackedSubagents.splice(i, 1);
      }
    }
  };
  const recordCompleted = (tc) => {
    const rawName = typeof tc.name === "string" ? tc.name.replace(/^default_api:/, "") : "";
    if (!rawName || rawName === "update_steps") return;
    const label = extractMcpServer(rawName, knownServers, tc.args) ? "MCP" : displayToolName(rawName, knownServers, tc.args);
    counts.set(label, (counts.get(label) ?? 0) + 1);
  };
  const inspectMetadata = (tc, createdAtMs) => {
    const rawName = typeof tc.name === "string" ? tc.name.replace(/^default_api:/, "") : "";
    if (!rawName) return {};
    if (rawName === "update_steps") {
      const parsed = parseUpdateSteps(tc.args);
      if (parsed) latestSteps = parsed;
      return {};
    }
    const skill = extractSkillFromToolCall(rawName, tc.args);
    if (skill) skillSet.add(skill);
    const mcp = extractMcpServer(rawName, knownServers, tc.args);
    if (mcp) mcpSet.add(mcp);
    if (rawName === "send_message") {
      const recipient = stringArg(tc.args, ["Recipient", "recipient"]);
      if (recipient && safeConversationId.test(recipient)) {
        const existing = subagentById.get(recipient);
        if (existing) {
          const revert = {
            sub: existing,
            prevStatus: existing.status,
            prevEndedAtMs: existing.endedAtMs,
            prevTurnIndex: existing.turnIndex
          };
          existing.status = "running";
          existing.endedAtMs = void 0;
          existing.turnIndex = turnIndex;
          return { reactivateRevert: revert };
        }
        const knownMeta = managedMetaById.get(recipient);
        const placeholder = {
          id: recipient,
          role: knownMeta?.role ?? "",
          typeName: knownMeta?.typeName,
          title: knownMeta?.role ?? "",
          status: "running",
          startedAtMs: createdAtMs,
          turnIndex
        };
        trackedSubagents.push(placeholder);
        subagentById.set(recipient, placeholder);
        return { subagents: [placeholder] };
      }
      return {};
    }
    if (rawName === "invoke_subagent") {
      const role = stringArg(tc.args, ["Role", "role"]);
      const typeName = stringArg(tc.args, ["TypeName", "type_name"]);
      const prompt = stringArg(tc.args, ["Prompt", "prompt"]);
      const reqModel = stringArg(tc.args, ["Model", "model"]);
      const sub = {
        role: sanitizeTitleText(role || typeName || "subagent"),
        typeName: sanitizeTitleText(typeName) || void 0,
        prompt: sanitizeTitleText(prompt) || void 0,
        title: buildSubagentTitle(role, typeName, prompt),
        status: "running",
        model: reqModel && reqModel !== "inherit" ? reqModel : void 0,
        startedAtMs: createdAtMs,
        turnIndex
      };
      trackedSubagents.push(sub);
      return { subagents: [sub] };
    }
    if (rawName === "manage_subagents") {
      const action = stringArg(tc.args, ["Action", "action"]);
      if (action === "kill_all") {
        for (const sub of trackedSubagents) {
          if (sub.status === "running") {
            sub.status = "completed";
            if (createdAtMs !== void 0) sub.endedAtMs = createdAtMs;
          }
        }
      } else if (action === "kill") {
        const ids = decodeArg(tc.args?.ConversationIds ?? tc.args?.conversation_ids);
        if (Array.isArray(ids)) {
          for (const rawId of ids) {
            if (typeof rawId !== "string") continue;
            const sub = subagentById.get(rawId.trim());
            if (sub && sub.status === "running") {
              sub.status = "completed";
              if (createdAtMs !== void 0) sub.endedAtMs = createdAtMs;
            }
          }
        }
      }
      return {};
    }
    if (rawName === "swarm" && stringArg(tc.args, ["action"]) === "kill") {
      const name = sanitizeTitleText(stringArg(tc.args, ["name"])).toLowerCase();
      if (name) {
        for (let i = trackedSubagents.length - 1; i >= 0; i -= 1) {
          const sub = trackedSubagents[i];
          if (sub.typeName === "swarm" && sub.role.toLowerCase() === name && sub.status === "running") {
            sub.status = "completed";
            if (createdAtMs !== void 0) sub.endedAtMs = createdAtMs;
            break;
          }
        }
      }
      return {};
    }
    if (rawName === "swarm" && stringArg(tc.args, ["action"]) === "model") {
      const name = sanitizeTitleText(stringArg(tc.args, ["name"])).toLowerCase();
      const nextModel = stringArg(tc.args, ["model"]);
      if (name && nextModel && nextModel.toLowerCase() !== "inherit") {
        for (let i = trackedSubagents.length - 1; i >= 0; i -= 1) {
          const sub = trackedSubagents[i];
          if (sub.typeName === "swarm" && sub.role.toLowerCase() === name) {
            const prevModel = sub.model;
            sub.model = nextModel;
            return { modelRevert: { sub, prevModel } };
          }
        }
      }
      return {};
    }
    if (rawName === "swarm" && stringArg(tc.args, ["action"]) === "add") {
      const baseName = sanitizeTitleText(stringArg(tc.args, ["name"]) || "worker");
      const brief = stringArg(tc.args, ["brief"]);
      const reqModel = stringArg(tc.args, ["model"]);
      const decodedTasks = decodeArg(tc.args?.tasks);
      const rawN = decodeArg(tc.args?.n);
      const shardCount = Array.isArray(decodedTasks) && decodedTasks.length > 0 ? Math.min(decodedTasks.length, 32) : typeof rawN === "number" && Number.isFinite(rawN) && rawN > 1 ? Math.min(Math.trunc(rawN), 32) : 0;
      if (shardCount > 0) {
        const created = [];
        for (let i = 0; i < shardCount; i += 1) {
          const shardName = `${baseName}-${i + 1}`;
          const taskSlice = Array.isArray(decodedTasks) && typeof decodedTasks[i] === "string" ? decodedTasks[i] : brief;
          const sub2 = {
            role: shardName,
            typeName: "swarm",
            prompt: sanitizeTitleText(taskSlice || brief) || void 0,
            title: buildSubagentTitle(shardName, "swarm", taskSlice || brief),
            status: "running",
            model: reqModel && reqModel.toLowerCase() !== "inherit" ? reqModel : void 0,
            startedAtMs: createdAtMs,
            turnIndex
          };
          trackedSubagents.push(sub2);
          created.push(sub2);
        }
        return { subagents: created };
      }
      const sub = {
        role: baseName,
        typeName: "swarm",
        prompt: sanitizeTitleText(brief) || void 0,
        title: buildSubagentTitle(baseName, "swarm", brief),
        status: "running",
        model: reqModel && reqModel.toLowerCase() !== "inherit" ? reqModel : void 0,
        startedAtMs: createdAtMs,
        turnIndex
      };
      trackedSubagents.push(sub);
      return { subagents: [sub] };
    }
    return {};
  };
  const rollbackFailedPendingSlot = (line, slot) => {
    if (pendingBatch.length > 1) {
      for (const candidate of pendingBatch) {
        if (candidate.subagents && candidate.subagents.some((s) => !s.id && line.includes(s.role))) {
          removeTrackedSubagents(candidate.subagents);
          candidate.subagents = void 0;
          return;
        }
        if (candidate.modelRevert && line.includes(candidate.modelRevert.sub.role)) {
          candidate.modelRevert.sub.model = candidate.modelRevert.prevModel;
          candidate.modelRevert = void 0;
          return;
        }
      }
    }
    if (!slot) return;
    if (slot.subagents && slot.subagents.length > 0) {
      const looksUnrelated = pendingBatch.length > 1 && (line.includes("no edits were applied") || line.includes("Command exited"));
      if (!looksUnrelated && slot.subagents.every((s) => !s.id || s.role === "")) {
        removeTrackedSubagents(slot.subagents);
        slot.subagents = void 0;
      }
    }
    if (slot.modelRevert) {
      slot.modelRevert.sub.model = slot.modelRevert.prevModel;
      slot.modelRevert = void 0;
    }
    if (slot.reactivateRevert) {
      const { sub, prevStatus, prevEndedAtMs, prevTurnIndex } = slot.reactivateRevert;
      sub.status = prevStatus;
      sub.endedAtMs = prevEndedAtMs;
      sub.turnIndex = prevTurnIndex;
      slot.reactivateRevert = void 0;
    }
  };
  const flushPendingAsCompleted = () => {
    for (let i = completedInBatch; i < pendingBatch.length; i += 1) {
      recordCompleted(pendingBatch[i].tc);
    }
    pendingBatch = [];
    completedInBatch = 0;
  };
  for (const line of text.split("\n")) {
    if (line.length < 10) continue;
    const head = line.slice(0, 260);
    if (/"type"\s*:\s*"GENERIC"/.test(head)) {
      const slot = completedInBatch < pendingBatch.length ? pendingBatch[completedInBatch] : void 0;
      if (isGenericError(head)) {
        rollbackFailedPendingSlot(line, slot);
      } else if (line.includes("conversationId") && line.includes("Created the following subagent")) {
        const idMatch = line.match(/conversationId\\*"\s*:\s*\\*"([0-9A-Za-z_-]{1,128})/);
        if (idMatch && idMatch[1]) {
          const pendingSub = pendingBatch.flatMap((s) => s.subagents ?? []).find((s) => !s.id && s.typeName !== "swarm");
          const targetSub = pendingSub ?? [...trackedSubagents].reverse().find((s) => !s.id && s.typeName !== "swarm");
          if (targetSub) {
            targetSub.id = idMatch[1];
            subagentById.set(idMatch[1], targetSub);
            const ts = extractCreatedAtMs(line, head);
            if (ts !== void 0) {
              targetSub.startedAtMs = ts;
            }
          }
        }
      } else if (line.length < 32768 && line.includes("conversation_id") && (line.includes('\\"status\\":\\"added\\"') || line.includes('\\"status\\": \\"added\\"'))) {
        const parsed = parseGenericJsonContent(line);
        if (parsed && parsed.obj.status === "added") {
          const entries = Array.isArray(parsed.obj.workers) ? parsed.obj.workers.filter((w) => Boolean(w && typeof w === "object")) : Array.isArray(parsed.obj.members) ? parsed.obj.members.filter((w) => Boolean(w && typeof w === "object")) : [parsed.obj];
          for (const rec of entries) {
            const workerName = sanitizeTitleText(typeof rec.name === "string" ? rec.name : "");
            const convId = typeof rec.conversation_id === "string" ? rec.conversation_id.trim() : "";
            const modelVal = sanitizeTitleText(
              typeof rec.model_display_name === "string" && rec.model_display_name || (typeof rec.model === "string" ? rec.model : "")
            );
            if (!workerName) continue;
            const targetKey = workerName.toLowerCase();
            let targetSub = [...trackedSubagents].reverse().find(
              (s) => s.typeName === "swarm" && s.role.toLowerCase() === targetKey && !s.id
            );
            if (!targetSub) {
              targetSub = [...trackedSubagents].reverse().find(
                (s) => s.typeName === "swarm" && s.role.toLowerCase() === targetKey
              );
            }
            if (!targetSub) {
              targetSub = {
                role: workerName,
                typeName: "swarm",
                title: workerName,
                status: "running",
                startedAtMs: parsed.createdAtMs,
                turnIndex
              };
              trackedSubagents.push(targetSub);
            }
            if (convId && safeConversationId.test(convId)) {
              targetSub.id = convId;
              subagentById.set(convId, targetSub);
            }
            if (modelVal && modelVal.toLowerCase() !== "inherit") {
              targetSub.model = modelVal;
            }
            if (targetSub.startedAtMs === void 0 && parsed.createdAtMs !== void 0) {
              targetSub.startedAtMs = parsed.createdAtMs;
            }
          }
        }
      } else if (line.length < 32768 && (line.includes('\\"status\\":\\"switched\\"') || line.includes('\\"status\\": \\"switched\\"'))) {
        const parsed = parseGenericJsonContent(line);
        if (parsed && parsed.obj.status === "switched") {
          const workerName = sanitizeTitleText(typeof parsed.obj.name === "string" ? parsed.obj.name : "");
          const modelVal = sanitizeTitleText(
            typeof parsed.obj.model_display_name === "string" && parsed.obj.model_display_name || (typeof parsed.obj.model === "string" ? parsed.obj.model : "")
          );
          if (workerName && modelVal && modelVal.toLowerCase() !== "inherit") {
            const targetKey = workerName.toLowerCase();
            const targetSub = [...trackedSubagents].reverse().find(
              (s) => s.typeName === "swarm" && s.role.toLowerCase() === targetKey
            );
            if (targetSub) {
              targetSub.model = modelVal;
            }
          }
        }
      } else if (line.includes("active subagent(s):") && line.includes("conversationId")) {
        const parsed = parseGenericJsonArrayEntries(line);
        if (parsed && parsed.entries.length > 0) {
          applyManagedSubagentsSnapshot(
            parsed.entries,
            parsed.createdAtMs,
            turnIndex,
            trackedSubagents,
            subagentById,
            managedMetaById
          );
        }
      } else if (line.includes("The tool's output was truncated") && line.includes("output.txt") && (slot && typeof slot.tc.name === "string" && slot.tc.name.replace(/^default_api:/, "") === "swarm" && stringArg(slot.tc.args, ["action"]) === "status" || line.includes('\\"board\\"') && line.includes('\\"members\\"'))) {
        const outputPath = extractTruncatedOutputPath(line);
        if (outputPath) {
          latestTruncatedStatus = {
            filePath: outputPath,
            createdAtMs: extractCreatedAtMs(line, head)
          };
        }
      } else if (line.length < 65536 && line.includes('\\"members\\"') && line.includes('\\"board\\"')) {
        const parsed = parseGenericJsonContent(line);
        if (parsed && Array.isArray(parsed.obj.members)) {
          applySwarmMembersSnapshot(parsed.obj.members, parsed.createdAtMs, turnIndex, trackedSubagents, subagentById);
          latestTruncatedStatus = null;
        }
      }
      if (slot) {
        recordCompleted(slot.tc);
        completedInBatch += 1;
      }
      continue;
    }
    if (/"type"\s*:\s*"SYSTEM_MESSAGE"/.test(head)) {
      if (line.includes("sender=")) {
        const senderMatch = line.match(/sender=([0-9A-Za-z_-]{1,128})/);
        if (senderMatch && senderMatch[1]) {
          const sub = subagentById.get(senderMatch[1]);
          if (sub) {
            sub.status = "completed";
            const msgTs = line.match(/timestamp=([^\s\\\]"]+)/);
            sub.endedAtMs = parseIsoMs(msgTs?.[1]) ?? extractCreatedAtMs(line, head);
          }
        }
      }
      continue;
    }
    if (/"type"\s*:\s*"CHECKPOINT"/.test(head)) {
      flushPendingAsCompleted();
      if (toolsScope === "turn") {
        counts.clear();
      }
      skillSet.clear();
      mcpSet.clear();
      const checkpointTs = extractCreatedAtMs(line, head);
      for (const sub of trackedSubagents) {
        if (sub.status === "running") {
          sub.status = "completed";
          if (sub.endedAtMs === void 0 && checkpointTs !== void 0) {
            sub.endedAtMs = checkpointTs;
          }
        }
      }
      latestTruncatedStatus = null;
      sawCheckpoint = true;
      continue;
    }
    if (/"type"\s*:\s*"USER_INPUT"/.test(head)) {
      flushPendingAsCompleted();
      turnIndex += 1;
      if (toolsScope === "turn") {
        counts.clear();
      }
      resetFinishedSteps();
      continue;
    }
    if (!/"type"\s*:\s*"PLANNER_RESPONSE"/.test(head)) {
      continue;
    }
    flushPendingAsCompleted();
    if (!line.includes('"tool_calls"')) {
      continue;
    }
    let entry;
    try {
      entry = JSON.parse(line);
    } catch {
      continue;
    }
    if (!Array.isArray(entry.tool_calls) || entry.tool_calls.length === 0) {
      continue;
    }
    const createdAtMs = parseIsoMs(entry.created_at);
    const batch = [];
    for (const item of entry.tool_calls) {
      if (item === null || typeof item !== "object" || Array.isArray(item)) continue;
      const tc = item;
      const meta = inspectMetadata(tc, createdAtMs);
      batch.push({ tc, subagents: meta.subagents, modelRevert: meta.modelRevert, reactivateRevert: meta.reactivateRevert });
    }
    pendingBatch = batch;
    completedInBatch = 0;
  }
  const normalizedState = typeof opts.agentState === "string" ? opts.agentState.toLowerCase() : "";
  const isIdle = normalizedState === "idle" || normalizedState === "error";
  const runningTools = [];
  const runningSendRecipients = /* @__PURE__ */ new Map();
  if (isIdle) {
    flushPendingAsCompleted();
  } else {
    for (let i = completedInBatch; i < pendingBatch.length; i += 1) {
      const tc = pendingBatch[i].tc;
      const rawName = typeof tc.name === "string" ? tc.name.replace(/^default_api:/, "") : "";
      if (!rawName || rawName === "update_steps") continue;
      let target = extractToolTarget(rawName, tc.args);
      if (rawName === "send_message") {
        const recipient = stringArg(tc.args, ["Recipient", "recipient"]);
        if (recipient) {
          const resolvedRole = subagentById.get(recipient)?.role || managedMetaById.get(recipient)?.role || "";
          if (resolvedRole) {
            target = resolvedRole;
          } else if (safeConversationId.test(recipient)) {
            runningSendRecipients.set(runningTools.length, recipient);
          }
        }
      }
      runningTools.push({
        name: displayToolName(rawName, knownServers, tc.args),
        rawName,
        target: target || void 0
      });
    }
  }
  const completedTools = [...counts.entries()].map(([name, count]) => ({ name, count }));
  const snapshot = {
    runningTools,
    completedTools,
    skills: [...skillSet],
    mcps: [...mcpSet],
    steps: latestSteps,
    subagents: selectTopSubagents(trackedSubagents, turnIndex)
  };
  return {
    snapshot,
    trackedSubagents,
    subagentById,
    managedMetaById,
    runningSendRecipients,
    turnIndex,
    latestTruncatedStatus,
    sawCheckpoint
  };
}
function applyTruncatedSwarmStatusFile(truncated, conversationId, homedir, brainDir, turnIndex, trackedSubagents, subagentById) {
  const base = brainDir || (homedir ? import_node_path5.default.join(homedir, ".gemini", "antigravity-cli", "brain") : "");
  if (!base || !safeConversationId.test(conversationId)) return false;
  const allowedStepsDir = import_node_path5.default.resolve(base, conversationId, ".system_generated", "steps");
  const resolvedTarget = import_node_path5.default.resolve(truncated.filePath);
  if (!resolvedTarget.startsWith(allowedStepsDir + import_node_path5.default.sep) || import_node_path5.default.basename(resolvedTarget) !== "output.txt") {
    return false;
  }
  try {
    const stat = import_node_fs7.default.statSync(resolvedTarget);
    if (!stat.isFile() || stat.size <= 0 || stat.size > maxTruncatedStatusBytes) return false;
    const raw = import_node_fs7.default.readFileSync(resolvedTarget, "utf8");
    const idx = raw.indexOf("{");
    if (idx < 0) return false;
    const parsed = JSON.parse(raw.slice(idx).trim());
    if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.members)) return false;
    applySwarmMembersSnapshot(parsed.members, truncated.createdAtMs, turnIndex, trackedSubagents, subagentById);
    return true;
  } catch {
    return false;
  }
}
function collectActivity(conversationId, opts = {}) {
  const transcriptPath = resolveTranscriptPath(conversationId, opts.homedir, opts.brainDir);
  if (!transcriptPath || typeof conversationId !== "string") return null;
  const maxBytes = opts.maxBytes ?? defaultMaxBytes;
  const tail = readTailWithOffset(transcriptPath, maxBytes);
  if (!tail || !tail.text) return null;
  const parsed = parseTranscriptActivityInternal(tail.text, {
    agentState: opts.agentState,
    knownMcpServers: opts.knownMcpServers,
    toolsScope: opts.toolsScope
  });
  const snapshot = parsed.snapshot;
  if (parsed.latestTruncatedStatus) {
    const applied = applyTruncatedSwarmStatusFile(
      parsed.latestTruncatedStatus,
      conversationId,
      opts.homedir ?? import_node_os3.default.homedir(),
      opts.brainDir,
      parsed.turnIndex,
      parsed.trackedSubagents,
      parsed.subagentById
    );
    if (applied) {
      snapshot.subagents = selectTopSubagents(parsed.trackedSubagents, parsed.turnIndex);
    }
  }
  const needsPrefixSkillsOrMcps = !parsed.sawCheckpoint;
  const needsPrefixSubagentInfo = parsed.trackedSubagents.some((s) => !s.id || !s.role || !s.model || s.startedAtMs === void 0) || parsed.runningSendRecipients.size > 0;
  if (tail.tailAlignedOffset > 0 && (needsPrefixSkillsOrMcps || needsPrefixSubagentInfo)) {
    const prefix = readPrefixIndex(
      transcriptPath,
      conversationId,
      tail.tailAlignedOffset,
      opts.knownMcpServers ?? [],
      opts.homedir ?? import_node_os3.default.homedir(),
      opts.prefixCacheDir
    );
    if (prefix) {
      if (needsPrefixSkillsOrMcps && prefix.skills.length > 0) {
        snapshot.skills = [.../* @__PURE__ */ new Set([...prefix.skills, ...snapshot.skills])];
      }
      if (needsPrefixSkillsOrMcps && prefix.mcps.length > 0) {
        snapshot.mcps = [.../* @__PURE__ */ new Set([...prefix.mcps, ...snapshot.mcps])];
      }
      let subagentsUpdated = false;
      for (const sub of parsed.trackedSubagents) {
        const info = (sub.id ? prefix.subagentsById[sub.id] : void 0) ?? (sub.role ? prefix.subagentsByRole[sub.role.toLowerCase()] : void 0);
        if (!info) continue;
        if (!sub.id && info.id) {
          sub.id = info.id;
          subagentsUpdated = true;
        }
        if (!sub.role && info.role) {
          sub.role = info.role;
          sub.title = info.role;
          subagentsUpdated = true;
        }
        if (!sub.typeName && info.typeName) {
          sub.typeName = info.typeName;
          subagentsUpdated = true;
        }
        if (!sub.model && info.model) {
          sub.model = info.model;
          subagentsUpdated = true;
        }
        if (sub.startedAtMs === void 0 && info.startedAtMs !== void 0) {
          sub.startedAtMs = info.startedAtMs;
          subagentsUpdated = true;
        }
      }
      if (subagentsUpdated) {
        snapshot.subagents = selectTopSubagents(parsed.trackedSubagents, parsed.turnIndex);
      }
      for (const [toolIdx, recipient] of parsed.runningSendRecipients.entries()) {
        const role = prefix.subagentsById[recipient]?.role;
        if (role && snapshot.runningTools[toolIdx]) {
          snapshot.runningTools[toolIdx].target = role;
        }
      }
    }
  }
  const normalizedState = typeof opts.agentState === "string" ? opts.agentState.toLowerCase() : "";
  const isIdle = normalizedState === "idle" || normalizedState === "error";
  const toolsScope = opts.toolsScope ?? "turn";
  const runningNames = new Set((opts.runningSubagentNames ?? []).map((n) => n.toLowerCase()));
  const enrichCandidates = snapshot.subagents.filter((sub) => {
    if (!sub.id || !needsConcreteSubagentModel(sub.model)) return false;
    const isRunning = sub.status === "running" || runningNames.has(sub.role.toLowerCase()) || sub.prompt !== void 0 && runningNames.has(sub.prompt.toLowerCase());
    return isRunning || !isIdle && !(toolsScope === "turn" && sub.inCurrentTurn === false);
  }).sort((a, b) => {
    const aRun = a.status === "running" || runningNames.has(a.role.toLowerCase()) ? 0 : 1;
    const bRun = b.status === "running" || runningNames.has(b.role.toLowerCase()) ? 0 : 1;
    return aRun - bRun;
  }).slice(0, maxEnrichedSubagentFiles);
  for (const sub of enrichCandidates) {
    if (!sub.id) continue;
    const subPath = resolveTranscriptPath(sub.id, opts.homedir, opts.brainDir);
    if (!subPath) continue;
    const model = readSubagentModel(subPath);
    if (model) sub.model = model;
  }
  return snapshot;
}

// src/statusline.ts
var import_node_path6 = __toESM(require("node:path"));
var colorReset = "\x1B[0m";
var colorBlue = "\x1B[34m";
var colorGreen = "\x1B[32m";
var colorYellow = "\x1B[33m";
var colorCyan = "\x1B[36m";
var colorMagenta = "\x1B[35m";
var colorRed = "\x1B[31m";
var colorOrange = "\x1B[38;5;208m";
var colorMuted = "\x1B[90m";
var colorTitleHighlight = "\x1B[1;97m";
var effortLabels = /* @__PURE__ */ new Map([["low", "Low"], ["medium", "Med"], ["high", "High"], ["xhigh", "XHigh"], ["max", "Max"]]);
function shortModelName(display, effort) {
  let short = display.trim().replace(/^MODEL_PLACEHOLDER_([A-Za-z0-9]+)\b/i, (_, id) => id.toUpperCase());
  short = short.split("Gemini").join("");
  short = short.split("Claude").join("");
  short = short.split("Thinking").join("");
  short = short.split("Orchestrator").join("Orch");
  short = short.split("(").join("");
  short = short.split(")").join("");
  short = short.split("Medium").join("Med");
  short = short.trim().split(/\s+/).filter(Boolean).join(" ");
  const suffix = short !== "" && effort !== void 0 && !/(?:^|[\s_-])(?:low|med(?:ium)?|(?:extra[ -]?)?high|x[ -]?high|max|extra)$/i.test(short) ? effortLabels.get(effort) : void 0;
  const nameWidth = suffix === void 0 ? 18 : 17 - suffix.length;
  if (visibleLen(short) > nameWidth) {
    short = `${truncateColumns(short, nameWidth - 3)}...`;
  }
  return suffix === void 0 ? short : `${short} ${suffix}`;
}
function formatCost(usd) {
  if (!Number.isFinite(usd) || usd <= 0) {
    return "$0.00";
  }
  if (usd >= 0.01) {
    return `$${usd.toFixed(2)}`;
  }
  if (usd >= 1e-3) {
    return `$${usd.toFixed(3)}`;
  }
  return "<$0.001";
}
var titleColumns = 24;
var adaptiveWideMinWidth = 80;
function renderTitle(raw, config, maxColsOverride) {
  if (!config.showTitle || typeof raw !== "string") return "";
  const text = sanitizeTitleText(raw);
  if (visibleLen(text) === 0) return "";
  const highPriority = config.titlePriority === "high";
  const prefix = highPriority ? withIcon(config, "\uF075 ", "") : "";
  const prefixLen = visibleLen(prefix);
  const maxCols = maxColsOverride ?? config.titleMaxColumns ?? titleColumns;
  const limit = Math.max(2, maxCols - prefixLen);
  const clipped = visibleLen(text) > limit ? `${truncateColumns(text, Math.max(1, limit - 1))}\u2026` : text;
  return colorize(prefix + clipped, highPriority ? colorTitleHighlight : colorMuted, config.color);
}
function packFlowHeaderWithAdaptiveTitle(flowSegments, rawTitle, config, width) {
  const clean = typeof rawTitle === "string" ? sanitizeTitleText(rawTitle) : "";
  if (!config.showTitle || clean === "") {
    return packFlowLines(flowSegments, width);
  }
  if (width < adaptiveWideMinWidth) {
    const lines2 = packFlowLines(flowSegments, width);
    const compact = renderTitle(clean, config, width);
    return compact !== "" ? [compact, ...lines2] : lines2;
  }
  const maxRightCols = Math.min(config.titleMaxColumns, Math.max(12, Math.floor(width * 0.35)));
  const titlePart = renderTitle(clean, config, maxRightCols);
  const titleWidth = visibleLen(titlePart);
  if (titleWidth === 0) {
    return packFlowLines(flowSegments, width);
  }
  const firstLineBudget = Math.max(20, width - titleWidth - 2);
  const lines = packFlowLines(flowSegments, width, firstLineBudget);
  if (lines.length === 0) {
    return [titlePart];
  }
  const free = width - visibleLen(lines[0]);
  if (free >= titleWidth + 2) {
    const next = lines.slice();
    next[0] = `${lines[0]}${" ".repeat(free - titleWidth)}${titlePart}`;
    return next;
  }
  if (free >= 14) {
    const fitted = renderTitle(clean, config, free - 2);
    const fittedWidth = visibleLen(fitted);
    if (fittedWidth > 0 && free >= fittedWidth + 2) {
      const next = lines.slice();
      next[0] = `${lines[0]}${" ".repeat(free - fittedWidth)}${fitted}`;
      return next;
    }
  }
  const fallback = renderTitle(clean, config, width);
  return fallback !== "" ? [fallback, ...lines] : lines;
}
function fitTitleWithParts(baseParts, rawTitle, config, width, trailingParts, minCols) {
  const natural = visibleLen(renderTitle(rawTitle, config));
  if (natural === 0) return "";
  const nonEmptyBase = baseParts.filter(Boolean);
  const nonEmptyTrailing = trailingParts.filter(Boolean);
  const withoutTitle = joinHeader(...nonEmptyBase, ...nonEmptyTrailing);
  const sepLen = withoutTitle ? 3 : 0;
  const avail = width - visibleLen(withoutTitle) - sepLen;
  if (avail < Math.min(minCols, natural)) return "";
  const cap = Math.min(config.titleMaxColumns ?? titleColumns, avail);
  const rendered = renderTitle(rawTitle, config, cap);
  if (!rendered) return "";
  const candidate = joinHeader(...nonEmptyBase, rendered, ...nonEmptyTrailing);
  return visibleLen(candidate) <= width ? candidate : "";
}
function renderCost(cost, config) {
  const usd = cost?.total_usd;
  if (!config.showCost || typeof usd !== "number" || !Number.isFinite(usd) || usd < 0) return "";
  return colorize(`${cost?.estimated === true ? "~" : ""}${formatCost(usd)}`, colorCyan, config.color);
}
function render(payload, opts) {
  const config = opts.config;
  const width = (payload.terminal_width ?? 0) <= 0 ? 80 : payload.terminal_width;
  const modelDisplay = payload.model?.display_name || payload.model?.id || "Gemini";
  const modelSegment = renderModelSegment(shortModelName(modelDisplay, payload.model?.effort), payload.plan_tier ?? "", config) + renderMode(payload.cycle_mode, config);
  const ctxPct = contextPercent(payload.context_window);
  const stateLabel = state(payload.agent_state ?? "");
  const quota = quotaInfo(opts.quota, modelDisplay, payload.quota, opts.now ?? /* @__PURE__ */ new Date(), payload.model?.quota_bucket);
  const rawTitle = opts.resolvedTitle !== void 0 ? opts.resolvedTitle : payload.conversation_title;
  if (config.multiline) {
    return renderMultiline(
      payload,
      config,
      width,
      modelSegment,
      ctxPct,
      quota,
      opts.gitBranch ?? "",
      stateLabel,
      opts.tokenMetrics ?? null,
      rawTitle,
      opts.workspaceEnv ?? null,
      opts.activity ?? null
    );
  }
  return renderSingleLine(payload, config, width, modelSegment, ctxPct, quota, stateLabel, opts.tokenMetrics ?? null, rawTitle);
}
function renderMultiline(payload, config, width, modelSegment, ctxPct, quota, branch2, stateLabel, tokenMetrics, rawTitle, workspaceEnv, activity) {
  const modelPart = modelSegment !== "" ? colorize(modelSegment, colorBlue, config.color) : "";
  const cwdPart = config.showCWD && payload.cwd ? colorize(withIcon(config, "\uF07C ", "") + import_node_path6.default.basename(payload.cwd), colorYellow, config.color) : "";
  const gitPart = config.showGitBranch && branch2 !== "" ? colorize(renderGitSegment(branch2, config), colorMagenta, config.color) : "";
  const line1Parts = [modelPart, cwdPart, gitPart].filter(Boolean);
  const stateText = config.showAgentState ? colorize(stateLabel, stateColor(stateLabel), config.color) : "";
  const titleText = renderTitle(rawTitle, config);
  const costText = renderCost(payload.cost, config);
  let lines;
  if (config.flowHeader) {
    let ctx = "Context ";
    if (config.showProgressBar) {
      ctx += `${progressBar(ctxPct, 10, config.color)} `;
    }
    ctx += contextValue(config, payload.context_window, ctxPct);
    if (visibleLen(ctx) > width) {
      ctx = `Context ${formatInt(ctxPct)}%`;
    }
    const usageSegments = config.usageStyle === "compact" ? compactQuotaSegments(config, quota) : (() => {
      let usage2 = usageLabel(config, quota, true);
      if (usage2 !== "" && visibleLen(usage2) > width) {
        usage2 = usageLabel(config, quota, false);
      }
      return usage2 ? [usage2] : [];
    })();
    const { full: tokFull, ttft, speed } = tokenParts(tokenMetrics, config);
    const sessionModel = payload.model?.display_name || payload.model?.id || "";
    const orchLabel = (tokFull !== "" || ttft !== "" || speed !== "") && config.showModel && tokenMetrics?.model && /orchestrator/i.test(sessionModel) ? colorize(shortModelName(tokenMetrics.model), colorBlue, config.color) : "";
    const envSeg = renderEnvSegment(workspaceEnv, config);
    const confirmSeg = config.showAgents && payload.tool_confirmation_pending === true ? colorize("\u26A0 Confirm", colorYellow, config.color) : "";
    const bgSeg = config.showAgents && typeof payload.task_count === "number" && payload.task_count > 0 ? colorize(`\u2699 ${payload.task_count} bg`, colorMuted, config.color) : "";
    const adaptiveTitle = config.showTitle && config.titlePosition === "adaptive";
    const flowSegments = [
      modelPart,
      cwdPart,
      gitPart,
      adaptiveTitle ? "" : titleText,
      stateText,
      confirmSeg,
      costText,
      ctx,
      ...usageSegments,
      orchLabel,
      tokFull,
      ttft,
      speed,
      envSeg,
      bgSeg
    ].filter(Boolean);
    lines = adaptiveTitle ? packFlowHeaderWithAdaptiveTitle(flowSegments, rawTitle, config, width) : packFlowLines(flowSegments, width);
  } else {
    let line1 = joinHeader(...line1Parts, titleText, stateText, costText);
    if (config.titlePriority === "high" && titleText !== "") {
      if (visibleLen(line1) > width) {
        line1 = joinHeader(...line1Parts, titleText, stateText);
      }
      if (visibleLen(line1) > width) {
        const fitted = fitTitleWithParts(line1Parts, rawTitle, config, width, [stateText], 18);
        if (fitted) line1 = fitted;
      }
      if (visibleLen(line1) > width) {
        const noCwd = [modelPart, gitPart].filter(Boolean);
        const fullNoCwd = joinHeader(...noCwd, titleText, stateText);
        line1 = visibleLen(fullNoCwd) <= width ? fullNoCwd : fitTitleWithParts(noCwd, rawTitle, config, width, [stateText], 12) || line1;
      }
      if (visibleLen(line1) > width) {
        const fitted = fitTitleWithParts([modelPart], rawTitle, config, width, [stateText], 12);
        if (fitted) line1 = fitted;
      }
      if (visibleLen(line1) > width) {
        const fitted = fitTitleWithParts([modelPart], rawTitle, config, width, [], 12);
        if (fitted) line1 = fitted;
      }
      if (visibleLen(line1) > width) {
        line1 = joinHeader(modelPart, stateText);
      }
      if (visibleLen(line1) > width) {
        line1 = modelPart;
      }
    } else {
      line1Parts.push(stateText);
      if (visibleLen(line1) > width) {
        line1 = joinHeader(...line1Parts, costText);
      }
      if (visibleLen(line1) > width) {
        line1 = joinHeader(...line1Parts);
      }
      if (visibleLen(line1) > width) {
        line1 = joinHeader(modelPart, gitPart, stateText);
      }
      if (visibleLen(line1) > width) {
        line1 = joinHeader(modelPart, stateText);
      }
      if (visibleLen(line1) > width) {
        line1 = modelPart;
      }
    }
    line1 = fit(line1, width);
    let ctx = "Context ";
    if (config.showProgressBar) {
      ctx += `${progressBar(ctxPct, 10, config.color)} `;
    }
    ctx += contextValue(config, payload.context_window, ctxPct);
    let line2 = joinHeader(ctx, usageLabel(config, quota, true));
    if (visibleLen(line2) > width) {
      const usageNoBar = usageLabel(config, quota, false);
      line2 = joinHeader(`Context ${contextValue(config, payload.context_window, ctxPct)}`, usageNoBar);
      if (visibleLen(line2) > width) {
        line2 = joinHeader(`Context ${formatInt(ctxPct)}%`, usageNoBar);
      }
    }
    if (visibleLen(line2) > width) {
      let coreUsage = "";
      if (quota.selected) {
        coreUsage = `Use ${usageValue(config, quota.selected)}`;
      }
      line2 = join(`Ctx ${formatInt(ctxPct)}%`, coreUsage);
    }
    if (visibleLen(line2) > width) {
      line2 = `${formatInt(ctxPct)}%`;
    }
    line2 = fit(line2, width);
    lines = [line1, line2];
    const tokenLine = renderTokenLine(tokenMetrics, config, width, payload.model?.display_name || payload.model?.id || "");
    if (tokenLine !== "") lines.push(tokenLine);
    const envLine = renderEnvLine(workspaceEnv, config, width, payload);
    if (envLine !== "") lines.push(envLine);
  }
  lines.push(...renderToolsLines(activity, config, width));
  const skillsLine = renderNamedListLine("Skills", activity?.skills ?? [], config.showSkills, config, width);
  const mcpsLine = renderNamedListLine("MCPs", activity?.mcps ?? [], config.showMcps, config, width);
  if (config.flowHeader && skillsLine !== "" && mcpsLine !== "") {
    const sep = colorize(" \u2502 ", colorMuted, config.color);
    const combined = `${skillsLine}${sep}${mcpsLine}`;
    if (visibleLen(combined) <= width) {
      lines.push(combined);
    } else {
      lines.push(skillsLine, mcpsLine);
    }
  } else {
    if (skillsLine !== "") lines.push(skillsLine);
    if (mcpsLine !== "") lines.push(mcpsLine);
  }
  lines.push(...renderAgentsLines(payload, activity, config, width));
  lines.push(...renderTodoLines(activity, config, width));
  return lines.join("\n");
}
function renderSingleLine(payload, config, width, modelSegment, ctxPct, quota, stateLabel, tokenMetrics, rawTitle) {
  const coloredBadge = colorize(modelSegment, colorBlue, config.color);
  const ctx = `Ctx ${contextValue(config, payload.context_window, ctxPct)}`;
  let tokens = tokenDetail(payload.context_window);
  if (tokens !== "" && config.contextValue === "percent") {
    tokens = colorize(tokens, colorMuted, config.color);
  } else {
    tokens = "";
  }
  const usage2 = colorize(usageLabel(config, quota, false), colorMuted, config.color);
  const stateText = config.showAgentState ? colorize(stateLabel, stateColor(stateLabel), config.color) : "";
  const costText = renderCost(payload.cost, config);
  const titleText = renderTitle(rawTitle, config);
  const { single: tokText, speed: speedText } = tokenParts(tokenMetrics, config);
  let bar = "";
  if (config.showProgressBar) {
    bar = progressBar(ctxPct, 10, config.color);
  }
  if (config.titlePriority === "high" && titleText !== "") {
    const natural = visibleLen(titleText);
    const high = [
      [natural, [coloredBadge, ctx, tokens, bar, usage2, tokText, speedText], [stateText, costText]],
      [18, [coloredBadge, ctx, tokens, bar, usage2, tokText, speedText], [stateText]],
      [18, [coloredBadge, ctx, tokens, bar, usage2, tokText], [stateText]],
      [18, [coloredBadge, ctx, tokens, bar, usage2], [stateText]],
      [18, [coloredBadge, ctx, bar, usage2], [stateText]],
      [12, [coloredBadge, ctx, usage2], [stateText]]
    ];
    for (const [minCols, before, after] of high) {
      const avail = width - visibleLen(join(...before, ...after)) - 2;
      if (avail < Math.min(minCols, natural)) continue;
      const line = join(...before, renderTitle(rawTitle, config, Math.min(config.titleMaxColumns, avail)), ...after);
      if (visibleLen(line) <= width) return line;
    }
  }
  const levels = [
    [coloredBadge, ctx, tokens, bar, usage2, tokText, speedText, config.titlePriority === "high" ? "" : titleText, stateText, costText],
    [coloredBadge, ctx, tokens, bar, usage2, tokText, speedText, stateText, costText],
    [coloredBadge, ctx, tokens, bar, usage2, tokText, stateText, costText],
    [coloredBadge, ctx, tokens, bar, usage2, stateText, costText],
    [coloredBadge, ctx, tokens, bar, usage2, stateText],
    [coloredBadge, ctx, bar, usage2, stateText],
    [coloredBadge, ctx, usage2, stateText],
    [coloredBadge, ctx, stateText],
    [ctx, stateText],
    [`${formatInt(ctxPct)}%`, stateLabel]
  ];
  for (const parts of levels) {
    const line = join(...parts);
    if (visibleLen(line) <= width) {
      return line;
    }
  }
  return fit(`${formatInt(ctxPct)}% ${stateLabel}`, width);
}
function tokenParts(metrics, config) {
  let full = "", short = "", bare = "", single = "";
  const pos = (n) => typeof n === "number" && Number.isFinite(n) && n > 0 ? n : 0;
  if (config.showTokens && metrics) {
    const inp = pos(metrics.inputTokens), out = pos(metrics.outputTokens), ratio = metrics.cacheHitRatio;
    if (inp + out > 0) {
      bare = `Tokens ${formatTokens(inp + out)}`;
      const pct = typeof ratio === "number" && Number.isFinite(ratio) ? clampInt(Math.trunc(ratio * 100 + 0.5)) : null;
      const paint = (text) => pct === null ? "" : ` ${colorize(`(${formatInt(pct)}% ${text})`, hitColor(pct), config.color)}`;
      full = `${bare} [in ${formatTokens(inp)}${paint("cached")} \xB7 out ${formatTokens(out)}]`;
      short = `${bare}${paint("hit")}`;
      single = colorize(pct === null ? bare : `${bare} (${formatInt(pct)}% hit)`, colorMuted, config.color);
    }
  } else if (config.showCacheHit && metrics) {
    const ratio = metrics.cacheHitRatio;
    if (typeof ratio === "number" && Number.isFinite(ratio)) {
      const clamped = Math.max(0, Math.min(100, ratio * 100));
      const label = `${clamped.toFixed(1)}%`;
      const pctInt = clampInt(Math.trunc(clamped + 0.5));
      full = `${colorize("Cache hit", colorMuted, config.color)} ${colorize(label, hitColor(pctInt), config.color)}`;
      short = `${colorize("Cache", colorMuted, config.color)} ${colorize(label, hitColor(pctInt), config.color)}`;
      bare = colorize(label, hitColor(pctInt), config.color);
      single = short;
    }
  }
  const ttftVal = config.showTokenSpeed && config.showTtft ? pos(metrics?.ttftSeconds) : 0;
  const tpsVal = config.showTokenSpeed ? pos(metrics?.tokensPerSecond) : 0;
  const ttft = ttftVal > 0 ? colorize(`TTFT ${ttftVal.toFixed(1)}s`, colorMuted, config.color) : "";
  const speed = tpsVal > 0 ? colorize(`${tpsVal >= 10 ? Math.round(tpsVal) : tpsVal.toFixed(1)} tok/s`, colorCyan, config.color) : "";
  return { full, short, bare, single, ttft, speed };
}
function renderEnvSegment(env, config) {
  if (!config.showEnv || !env) return "";
  const parts = [];
  if (env.ruleFiles > 0) parts.push(`${env.ruleFiles} ${env.ruleLabel}`);
  if (env.mcpCount > 0) parts.push(`${env.mcpCount} MCPs`);
  if (env.hookCount > 0) parts.push(`${env.hookCount} hooks`);
  if (parts.length === 0) return "";
  return colorize(parts.join(" \u2502 "), colorMuted, config.color);
}
function renderEnvLine(env, config, width, payload) {
  const parts = [];
  const envSeg = renderEnvSegment(env, config);
  if (envSeg !== "") parts.push(envSeg);
  if (config.showAgents && payload?.tool_confirmation_pending === true) {
    parts.push(colorize("\u26A0 Confirm", colorYellow, config.color));
  }
  if (config.showAgents && typeof payload?.task_count === "number" && payload.task_count > 0) {
    parts.push(colorize(`\u2699 ${payload.task_count} bg`, colorMuted, config.color));
  }
  if (parts.length === 0) return "";
  return fit(parts.join(colorize(" \u2502 ", colorMuted, config.color)), width);
}
function packFlowLines(segments, width, firstLineMaxWidth = width) {
  const lines = [];
  let current = "";
  const firstMax = Math.max(1, Math.min(width, firstLineMaxWidth));
  const limitForCurrent = () => lines.length === 0 ? firstMax : width;
  for (const seg of segments) {
    if (!seg) continue;
    if (current === "") {
      current = fit(seg, limitForCurrent());
      continue;
    }
    const candidate = `${current} \u2502 ${seg}`;
    if (visibleLen(candidate) <= limitForCurrent()) {
      current = candidate;
    } else {
      lines.push(current);
      current = fit(seg, width);
    }
  }
  if (current !== "") lines.push(current);
  return lines;
}
function clipText(text, maxCols) {
  if (maxCols <= 0) return "";
  if (visibleLen(text) <= maxCols) return text;
  if (maxCols === 1) return "\u2026";
  return `${truncateColumns(text, maxCols - 1)}\u2026`;
}
function renderToolsLines(activity, config, width) {
  if (!config.showTools || !activity) return [];
  const c = config.color;
  const items = [];
  const running = activity.runningTools;
  const maxRunning = 2;
  const targetCap = Math.max(8, Math.min(28, Math.floor(width * 0.4)));
  const maxToolNameCols = 26;
  for (const done of activity.completedTools.slice(-config.toolsMaxItems)) {
    items.push(`${colorize("\u2713", colorGreen, c)} ${colorize(`${clipText(done.name, maxToolNameCols)} \xD7${done.count}`, colorMuted, c)}`);
  }
  for (const tool of running.slice(0, maxRunning)) {
    const target = tool.target ? colorize(`: ${clipText(tool.target, targetCap)}`, colorMuted, c) : "";
    items.push(`${colorize("\u25D0", colorYellow, c)} ${colorize(clipText(tool.name, maxToolNameCols), colorCyan, c)}${target}`);
  }
  if (running.length > maxRunning) {
    items.push(colorize(`+${running.length - maxRunning} running`, colorYellow, c));
  }
  if (items.length === 0) return [];
  const sep = colorize(" \u2502 ", colorMuted, c);
  const lines = [];
  let current = "";
  for (const item of items) {
    if (current === "") {
      current = fit(item, width);
      continue;
    }
    const candidate = `${current}${sep}${item}`;
    if (visibleLen(candidate) <= width) {
      current = candidate;
    } else if (lines.length === 0) {
      lines.push(current);
      current = fit(item, width);
    } else {
      break;
    }
  }
  if (current !== "") lines.push(current);
  return lines;
}
var namedListMaxVisible = 4;
function renderNamedListLine(label, names, enabled, config, width) {
  if (!enabled || names.length === 0) return "";
  const c = config.color;
  const prefix = `${colorize("\u2713", colorGreen, c)} ${colorize(`${label} (${names.length}):`, colorMuted, c)} `;
  const avail = width - visibleLen(prefix);
  if (avail <= 2) {
    return fit(`${colorize("\u2713", colorGreen, c)} ${colorize(`${label} (${names.length})`, colorMuted, c)}`, width);
  }
  const initialCount = Math.min(names.length, namedListMaxVisible);
  for (let count = initialCount; count >= 1; count -= 1) {
    const shown = names.slice(-count).join(", ");
    const remaining2 = names.length - count;
    const morePlain2 = remaining2 > 0 ? `, +${remaining2} more` : "";
    if (visibleLen(shown) + visibleLen(morePlain2) <= avail) {
      const moreColored = remaining2 > 0 ? colorize(morePlain2, colorMuted, c) : "";
      return `${prefix}${colorize(shown, colorCyan, c)}${moreColored}`;
    }
  }
  const latestName = names[names.length - 1];
  const remaining = names.length - 1;
  const morePlain = remaining > 0 ? `, +${remaining} more` : "";
  const moreWidth = visibleLen(morePlain);
  if (remaining > 0 && avail > moreWidth + 2) {
    const clippedLatest = clipText(latestName, avail - moreWidth);
    return `${prefix}${colorize(clippedLatest, colorCyan, c)}${colorize(morePlain, colorMuted, c)}`;
  }
  return `${prefix}${colorize(clipText(latestName, avail), colorCyan, c)}`;
}
var subagentModelAliases = /* @__PURE__ */ new Map([
  ["flash_lite", "Flash Lite"],
  ["flash-lite", "Flash Lite"],
  ["flash", "Flash"],
  ["pro", "Pro"]
]);
function normalizeSubagentModelString(raw, effort) {
  const value = raw.trim();
  if (value === "") return "";
  const aliased = subagentModelAliases.get(value.toLowerCase());
  if (aliased) return aliased;
  const placeholderMatch = value.match(/^MODEL_PLACEHOLDER_([A-Za-z0-9]+)$/i);
  if (placeholderMatch && placeholderMatch[1]) {
    return placeholderMatch[1].toUpperCase();
  }
  if (/^MODEL_[A-Z0-9_]+$/.test(value)) {
    const trimmed = value.replace(/^MODEL_(?:GOOGLE_)?(?:GEMINI_)?/, "").replace(/_/g, " ");
    return shortModelName(trimmed, effort);
  }
  if (/^[a-z0-9._-]+$/i.test(value) && value.includes("-")) {
    const cleaned = value.replace(/^(?:gemini|claude)-/i, "").replace(/\bextra-high\b/gi, "xhigh").replace(/\b(\d+)-(\d+)\b/g, "$1.$2").split("-").filter(Boolean).map((part) => {
      const low = part.toLowerCase();
      if (low === "medium") return "Med";
      if (low === "xhigh") return "XHigh";
      if (/^\d/.test(part)) return part;
      return title(part);
    }).join(" ");
    return shortModelName(cleaned, effort);
  }
  const normalized = value.replace(/\bextra[\s-]+high\b/gi, "XHigh").replace(/\bx[\s-]?high\b/gi, "XHigh").replace(/\bmedium\b/gi, "Med");
  return shortModelName(normalized, effort);
}
function stripEffortSuffix(modelLabel) {
  return modelLabel.replace(/\s+(?:minimal|low|med|medium|high|xhigh|max)$/i, "").trim().toLowerCase();
}
var leadingVersionRegex = /^(\d+(?:\.\d+)?)\s+(.+)$/;
function stripVersionPrefix(modelLabel) {
  const m = modelLabel.match(leadingVersionRegex);
  return m ? m[2] : modelLabel;
}
function alignSubagentModelWithParent(modelLabel, parentModel) {
  if (!modelLabel || !parentModel || leadingVersionRegex.test(modelLabel)) {
    return modelLabel;
  }
  const parentVer = parentModel.match(leadingVersionRegex);
  if (!parentVer) return modelLabel;
  const parentFamily = stripEffortSuffix(parentVer[2]);
  const childFamily = stripEffortSuffix(modelLabel);
  if (parentFamily !== "" && parentFamily === childFamily) {
    return `${parentVer[1]} ${modelLabel}`;
  }
  return modelLabel;
}
function formatSubagentModel(raw, payload, parentModel) {
  const value = raw?.trim() || "";
  if (value === "" || value.toLowerCase() === "inherit") {
    const parent = payload.model?.display_name || payload.model?.id || "";
    return parent ? normalizeSubagentModelString(parent, payload.model?.effort) : "";
  }
  const formatted = normalizeSubagentModelString(value);
  return parentModel ? alignSubagentModelWithParent(formatted, parentModel) : formatted;
}
function normalizeSubagentStatus(raw) {
  if (typeof raw !== "string") return "completed";
  switch (raw.trim().toLowerCase()) {
    case "running":
    case "working":
    case "thinking":
    case "tool_use":
    case "in_progress":
    case "waiting_for_dependents":
      return "running";
    case "failed":
    case "error":
      return "failed";
    default:
      return "completed";
  }
}
function filterVisibleSubagents(subagents, payload, config) {
  const normalizedState = typeof payload.agent_state === "string" ? payload.agent_state.toLowerCase() : "";
  const isIdle = normalizedState === "idle" || normalizedState === "error";
  return subagents.filter((s) => {
    if (s.status === "running") return true;
    if (isIdle) return false;
    if (config.toolsScope === "turn" && s.inCurrentTurn === false) return false;
    return true;
  });
}
function subagentStatusRank(status) {
  if (status === "running") return 0;
  if (status === "failed") return 1;
  return 2;
}
function compareLex(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
function sortSubagents(items) {
  return items.slice().sort((a, b) => {
    const rankDiff = subagentStatusRank(a.sub.status) - subagentStatusRank(b.sub.status);
    if (rankDiff !== 0) return rankDiff;
    const aStart = a.sub.startedAtMs;
    const bStart = b.sub.startedAtMs;
    if (aStart !== void 0 && bStart !== void 0 && aStart !== bStart) {
      return aStart - bStart;
    }
    if (aStart !== void 0 && bStart === void 0) return -1;
    if (aStart === void 0 && bStart !== void 0) return 1;
    if (a.transcriptOrder !== b.transcriptOrder) {
      return a.transcriptOrder - b.transcriptOrder;
    }
    return compareLex(a.sub.role.toLowerCase(), b.sub.role.toLowerCase()) || compareLex(a.sub.title.toLowerCase(), b.sub.title.toLowerCase()) || compareLex(a.sub.model ?? "", b.sub.model ?? "") || compareLex(a.sub.id ?? "", b.sub.id ?? "");
  }).map((item) => item.sub);
}
function extractSubagentDisplayName(rawName) {
  const clean = sanitizeTitleText(rawName);
  if (!clean) return "";
  const swarmMatch = clean.match(/(?:^|:\s*)swarm\s+worker\s*\((.+)\)\s*$/i);
  if (swarmMatch && swarmMatch[1]) {
    return sanitizeTitleText(swarmMatch[1]);
  }
  const prefixed = clean.match(/^(?:worker|self|research|agent|subagent)\s*:\s*(.+)$/i);
  if (prefixed && prefixed[1]) {
    const rest = sanitizeTitleText(prefixed[1]);
    if (rest && !isGenericSubagentRole(rest)) return rest;
  }
  return "";
}
function modelHasEffort(raw) {
  return /(?:^|[\s(_-])(minimal|low|med|medium|(?:extra[\s-]+)?high|x[\s-]?high|max|thinking)(?:$|[\s)_-])/i.test(raw);
}
function chooseSubagentModel(transcriptModel, payloadModel) {
  const t = transcriptModel?.trim() || "";
  const p = payloadModel?.trim() || "";
  const tValid = t !== "" && t.toLowerCase() !== "inherit";
  const pValid = p !== "" && p.toLowerCase() !== "inherit";
  if (tValid && pValid) {
    const tIsAlias = subagentModelAliases.has(t.toLowerCase());
    const pIsAlias = subagentModelAliases.has(p.toLowerCase());
    if (modelHasEffort(p)) return p;
    if (modelHasEffort(t) && !tIsAlias) {
      if (pIsAlias) return t;
      const pBase = stripEffortSuffix(normalizeSubagentModelString(p));
      const tBase = stripEffortSuffix(normalizeSubagentModelString(t));
      if (pBase !== "" && (pBase === tBase || stripVersionPrefix(pBase) === stripVersionPrefix(tBase))) return t;
    }
    if (pIsAlias && !tIsAlias) return t;
    return p;
  }
  if (pValid) return p;
  if (tValid) return t;
  return void 0;
}
function looksLikeRawPrompt(raw) {
  return raw.length > 36 || /[\r\n`*]/.test(raw) || /(?:\.\s+|;\s+|[。；])/.test(raw);
}
function mergeSubagents(payload, activity, config) {
  const fromTranscript = (activity?.subagents ?? []).map((s) => ({ ...s }));
  if (!Array.isArray(payload.subagents)) {
    const visible2 = filterVisibleSubagents(fromTranscript, payload, config);
    return sortSubagents(visible2.map((sub, idx) => ({ sub, transcriptOrder: idx })));
  }
  if (payload.subagents.length === 0) {
    return [];
  }
  const candidates = payload.subagents.filter((p) => Boolean(p && typeof p === "object")).map((p) => {
    const pId = sanitizeTitleText(p.conversation_id || p.id || "");
    const rawRole = typeof p.role === "string" ? p.role : "";
    const pRole = sanitizeTitleText(rawRole);
    const pName = sanitizeTitleText(p.name || "");
    const workerName = extractSubagentDisplayName(pName);
    const pModel = sanitizeTitleText(p.model || "");
    const payloadTitle = sanitizeTitleText(p.title || p.task || "");
    const status = normalizeSubagentStatus(p.status);
    return { pId, rawRole, pRole, pName, workerName, pModel, payloadTitle, status };
  }).filter((c) => Boolean(c.pRole || c.pName || c.pId)).sort(
    (a, b) => subagentStatusRank(a.status) - subagentStatusRank(b.status) || compareLex(a.pId, b.pId) || compareLex((a.workerName || a.pName).toLowerCase(), (b.workerName || b.pName).toLowerCase()) || compareLex(a.pRole.toLowerCase(), b.pRole.toLowerCase()) || compareLex(a.pModel, b.pModel)
  );
  const sharedNameCounts = /* @__PURE__ */ new Map();
  for (const c of candidates) {
    const key = (c.workerName || c.pName).toLowerCase();
    if (!key) continue;
    sharedNameCounts.set(key, (sharedNameCounts.get(key) ?? 0) + 1);
  }
  const used = /* @__PURE__ */ new Set();
  const findNewestUnused = (status, predicate) => {
    for (let i = fromTranscript.length - 1; i >= 0; i -= 1) {
      if (used.has(i)) continue;
      if (fromTranscript[i].status === status && predicate(fromTranscript[i])) return i;
    }
    for (let i = fromTranscript.length - 1; i >= 0; i -= 1) {
      if (used.has(i)) continue;
      if (predicate(fromTranscript[i])) return i;
    }
    return -1;
  };
  const merged = [];
  for (const c of candidates) {
    let matchIdx = -1;
    if (c.pId) {
      matchIdx = findNewestUnused(c.status, (s) => s.id === c.pId);
    }
    if (matchIdx < 0 && c.workerName) {
      const targetWorker = c.workerName.toLowerCase();
      matchIdx = findNewestUnused(c.status, (s) => s.role.toLowerCase() === targetWorker);
    }
    if (matchIdx < 0 && c.pRole) {
      const targetRole = c.pRole.toLowerCase();
      matchIdx = findNewestUnused(c.status, (s) => s.role.toLowerCase() === targetRole);
    }
    if (matchIdx < 0 && c.pRole) {
      const targetPrompt = c.pRole.toLowerCase();
      matchIdx = findNewestUnused(c.status, (s) => s.prompt !== void 0 && s.prompt.toLowerCase() === targetPrompt);
      if (matchIdx < 0 && targetPrompt.length >= 64) {
        const minPrefixLen = 64;
        const pickLongestPrefix = (requireSameStatus) => {
          let bestIdx = -1;
          let bestLen = 0;
          for (let i = fromTranscript.length - 1; i >= 0; i -= 1) {
            if (used.has(i)) continue;
            const entry = fromTranscript[i];
            if (requireSameStatus && entry.status !== c.status) continue;
            if (!entry.prompt) continue;
            const sp = entry.prompt.toLowerCase();
            if (sp.length < minPrefixLen) continue;
            if (targetPrompt.startsWith(sp) || sp.startsWith(targetPrompt)) {
              const overlap = Math.min(sp.length, targetPrompt.length);
              if (overlap > bestLen) {
                bestLen = overlap;
                bestIdx = i;
              }
            }
          }
          return bestIdx;
        };
        matchIdx = pickLongestPrefix(true);
        if (matchIdx < 0) {
          matchIdx = pickLongestPrefix(false);
        }
      }
    }
    if (matchIdx < 0 && !c.pRole && c.pName) {
      const targetName = c.pName.toLowerCase();
      matchIdx = findNewestUnused(c.status, (s) => s.role.toLowerCase() === targetName);
    }
    if (matchIdx >= 0) {
      used.add(matchIdx);
      const matched = fromTranscript[matchIdx];
      merged.push({
        sub: {
          ...matched,
          role: c.workerName || matched.role,
          title: c.payloadTitle || c.workerName || matched.title,
          model: chooseSubagentModel(matched.model, c.pModel),
          status: c.status
        },
        transcriptOrder: matchIdx
      });
    } else {
      const cleanedRole = c.rawRole ? extractConcisePromptTitle(c.rawRole) || c.pRole : "";
      const nameCandidate = c.workerName || c.pName;
      const isDuplicateName = nameCandidate !== "" && (sharedNameCounts.get(nameCandidate.toLowerCase()) ?? 0) > 1;
      const preferName = Boolean(c.workerName) || Boolean(c.pName) && !isGenericSubagentRole(c.pName) && !isDuplicateName && (!c.rawRole || looksLikeRawPrompt(c.rawRole));
      const fallbackLabel = isDuplicateName && cleanedRole ? cleanedRole : c.workerName || (preferName ? c.pName : cleanedRole || c.pName);
      const titleText = c.payloadTitle ? fallbackLabel && !c.payloadTitle.toLowerCase().startsWith(fallbackLabel.toLowerCase()) ? `${fallbackLabel}: ${c.payloadTitle}` : c.payloadTitle : fallbackLabel;
      merged.push({
        sub: {
          id: c.pId || void 0,
          role: fallbackLabel || "subagent",
          title: titleText,
          model: chooseSubagentModel(void 0, c.pModel),
          status: c.status,
          // Unmatched completed entries come from session-lifetime CLI subagent maps (often scrolled
          // past the transcript tail or from earlier turns); keep running and failed items visible.
          inCurrentTurn: c.status === "running" || c.status === "failed"
        },
        transcriptOrder: Number.MAX_SAFE_INTEGER
      });
    }
  }
  const visible = merged.filter((item) => filterVisibleSubagents([item.sub], payload, config).length > 0);
  return sortSubagents(visible);
}
function subagentChipLabel(sub) {
  const role = sanitizeTitleText(sub.role);
  if (role && !isGenericSubagentRole(role) && !looksLikeRawPrompt(role)) {
    return role;
  }
  return sanitizeTitleText(sub.title) || role || "subagent";
}
function renderSubagentChip(sub, payload, parentModel, config, maxChipWidth) {
  const c = config.color;
  const marker = sub.status === "running" ? colorize("\u25D0", colorYellow, c) : sub.status === "failed" ? colorize("\u2717", colorRed, c) : colorize("\u2713", colorGreen, c);
  const labelColor = sub.status === "running" ? colorCyan : sub.status === "failed" ? colorRed : colorMuted;
  const modelLabel = formatSubagentModel(sub.model, payload, parentModel);
  const modelDiffers = Boolean(modelLabel && parentModel && modelLabel !== parentModel);
  const modelColor = modelDiffers ? colorMagenta : colorBlue;
  const modelSuffix = modelLabel ? `${colorize(" \xB7 ", colorMuted, c)}${colorize(modelLabel, modelColor, c)}` : "";
  const label = subagentChipLabel(sub);
  const lead = `${marker} `;
  const preferredLabelCap = 24;
  for (const minLabel of [6, 3]) {
    const avail = Math.min(preferredLabelCap, maxChipWidth - visibleLen(lead) - visibleLen(modelSuffix));
    if (avail >= minLabel) {
      return `${lead}${colorize(clipText(label, avail), labelColor, c)}${modelSuffix}`;
    }
  }
  if (modelLabel) {
    return fit(`${lead}${colorize(modelLabel, modelColor, c)}`, maxChipWidth);
  }
  return fit(`${lead}${colorize(label, labelColor, c)}`, maxChipWidth);
}
function renderAgentsLines(payload, activity, config, width) {
  if (!config.showAgents) return [];
  const subagents = mergeSubagents(payload, activity, config);
  if (subagents.length === 0) return [];
  const c = config.color;
  const parentModel = formatSubagentModel(void 0, payload);
  const prefix = colorize(`Agents (${subagents.length}): `, colorMuted, c);
  const sep = colorize(" \u2502 ", colorMuted, c);
  const firstLineChipCap = Math.max(12, width - visibleLen(prefix));
  const renderChip = (sub, cap) => renderSubagentChip(sub, payload, parentModel, config, cap);
  const maxLines = 2;
  const lines = [];
  let current = prefix;
  let currentHasChip = false;
  let renderedCount = 0;
  const appendMoreIndicator = () => {
    const remaining = subagents.length - renderedCount;
    if (remaining <= 0) return;
    const more = colorize(`+${remaining} more`, colorMuted, c);
    if (visibleLen(`${current}${sep}${more}`) <= width) {
      current = `${current}${sep}${more}`;
    } else {
      const avail = Math.max(4, width - visibleLen(sep) - visibleLen(more));
      current = `${fit(current, avail)}${sep}${more}`;
    }
  };
  for (let i = 0; i < subagents.length; i += 1) {
    const isLast = i === subagents.length - 1;
    const onFinalLine = lines.length + 1 >= maxLines;
    if (!currentHasChip) {
      const chip2 = renderChip(subagents[i], firstLineChipCap);
      current = fit(`${current}${chip2}`, width);
      currentHasChip = true;
      renderedCount += 1;
      continue;
    }
    const chip = renderChip(subagents[i], width);
    const candidate = `${current}${sep}${chip}`;
    if (!onFinalLine) {
      if (visibleLen(candidate) <= width) {
        current = candidate;
        renderedCount += 1;
        continue;
      }
      lines.push(current);
      if (!isLast) {
        const remAfter2 = subagents.length - (i + 1);
        const moreAfter2 = colorize(`+${remAfter2} more`, colorMuted, c);
        if (visibleLen(`${chip}${sep}${moreAfter2}`) <= width) {
          current = chip;
        } else {
          const capWithMore = Math.max(12, width - visibleLen(sep) - visibleLen(moreAfter2));
          current = fit(renderChip(subagents[i], capWithMore), capWithMore);
        }
      } else {
        current = fit(chip, width);
      }
      currentHasChip = true;
      renderedCount += 1;
      continue;
    }
    if (isLast) {
      if (visibleLen(candidate) <= width) {
        current = candidate;
        renderedCount += 1;
        continue;
      }
      appendMoreIndicator();
      break;
    }
    const remAfter = subagents.length - (renderedCount + 1);
    const moreAfter = colorize(`+${remAfter} more`, colorMuted, c);
    if (visibleLen(`${candidate}${sep}${moreAfter}`) <= width) {
      current = candidate;
      renderedCount += 1;
      continue;
    }
    appendMoreIndicator();
    break;
  }
  if (currentHasChip) {
    lines.push(current);
  }
  return lines;
}
function renderTodoLines(activity, config, width) {
  if (!config.showTodos || !activity?.steps || activity.steps.items.length === 0) return [];
  const c = config.color;
  const lines = [];
  for (let i = 0; i < activity.steps.items.length; i += 1) {
    const item = activity.steps.items[i];
    const num = `${i + 1}. `;
    let marker;
    let textColor;
    if (item.status === "done") {
      marker = colorize("\u2713", colorGreen, c);
      textColor = colorMuted;
    } else if (item.status === "in_progress") {
      marker = colorize("\u25D0", colorYellow, c);
      textColor = colorCyan;
    } else if (item.status === "failed") {
      marker = colorize("\u2717", colorRed, c);
      textColor = colorRed;
    } else if (item.status === "skipped") {
      marker = colorize("\u2298", colorMuted, c);
      textColor = colorMuted;
    } else {
      marker = colorize("\u25CB", colorMuted, c);
      textColor = colorMuted;
    }
    const prefix = `${marker} `;
    const avail = Math.max(4, width - visibleLen(prefix));
    const body = clipText(`${num}${item.title}`, avail);
    lines.push(`${prefix}${colorize(body, textColor, c)}`);
  }
  return lines;
}
function hitColor(pct) {
  return pct >= 70 ? colorGreen : pct >= 30 ? colorYellow : colorMuted;
}
function renderTokenLine(metrics, config, width, sessionModel) {
  const { full, short, bare, ttft, speed } = tokenParts(metrics, config);
  const line = joinHeader(full, ttft, speed);
  const label = line !== "" && config.showModel && metrics?.model && /orchestrator/i.test(sessionModel) ? colorize(shortModelName(metrics.model), colorBlue, config.color) : "";
  const candidates = [
    joinHeader(label, line),
    line,
    joinHeader(short, ttft, speed),
    joinHeader(short, speed),
    short,
    bare || joinHeader(ttft, speed),
    speed
  ].filter(Boolean);
  for (const candidate of candidates) if (visibleLen(candidate) <= width) return candidate;
  return candidates.length > 0 ? fit(candidates[candidates.length - 1], width) : "";
}
function renderModelSegment(shortModel, rawPlan, config) {
  if (!config.showPlan) {
    if (config.showModel && shortModel !== "") {
      return `${withIcon(config, "\uEE9C ", "")}${shortModel}`;
    }
    return "";
  }
  const trimmed = rawPlan.trim();
  const knownTier = trimmed.match(/^(?:Google AI\s+)?(Pro|Ultra|Free)$/i);
  const plan = knownTier ? title(knownTier[1]) : "Plan ?";
  if (config.showModel && shortModel !== "") {
    return `${withIcon(config, "\uEE9C ", "")}${shortModel} | ${renderPlan(plan, config)}`;
  }
  if (plan === "Pro") {
    return `${withIcon(config, "\uEE9C ", "")}${renderPlan(plan, config)} Tier`;
  }
  return `${withIcon(config, "\uEE9C ", "")}${plan}`;
}
var modeLabels = /* @__PURE__ */ new Map([
  ["plan", ["Plan", colorCyan]],
  ["accept-edits", ["Accept Edits", colorYellow]],
  ["auto", ["Auto", colorOrange]]
]);
function renderMode(raw, config) {
  if (!config.showMode || typeof raw !== "string") return "";
  const mode = raw.toLowerCase();
  if (mode === "" || mode === "default") return "";
  const known = modeLabels.get(mode);
  if (known) return ` | ${colorize(known[0], known[1], config.color)}`;
  if (!/^[a-z][a-z0-9-]{0,23}$/.test(mode)) return "";
  const label = mode.split("-").filter(Boolean).map(title).join(" ");
  return ` | ${colorize(label, colorYellow, config.color)}`;
}
function renderPlan(plan, config) {
  if (plan === "Pro") {
    return `${withIcon(config, "\uF0A3 ", "")}Pro`;
  }
  return plan;
}
function renderGitSegment(branch2, config) {
  if (branch2 === "git") {
    return `${withIcon(config, "\uE725 ", "")}git`;
  }
  return `${withIcon(config, "\uE725 ", "")}${branch2}`;
}
function resetSuffix(config, reset) {
  return ` ${withIcon(config, "\u21BB ", "")}Reset ${reset}`;
}
function inlineResetSuffix(config, reset) {
  if (reset === "") {
    return "";
  }
  return ` (${withIcon(config, "\u21BB ", "")}${reset})`;
}
function withIcon(config, icon, fallback) {
  return config.showIcons ? icon : fallback;
}
function quotaInfo(cache, modelDisplay, officialQuota, now, quotaBucket) {
  const cachedBuckets = liveCachedBuckets(cache, now);
  if (cachedBuckets !== null) {
    const merged = mergeQuotaBuckets(officialQuota ?? {}, cachedBuckets, now, cache?.timestamp);
    const plan = officialQuota && geminiPlanKeys.some((key) => Object.prototype.hasOwnProperty.call(officialQuota, key)) ? officialQuota : merged;
    const mergedInfo = officialQuotaInfo(merged, modelDisplay, plan, quotaBucket);
    if (mergedInfo !== null) {
      return mergedInfo;
    }
  }
  const cacheInfo = cacheQuotaInfo(cache, modelDisplay);
  const official = officialQuotaInfo(officialQuota, modelDisplay, officialQuota, quotaBucket);
  if (official !== null) {
    const blocksLegacy5h = officialQuota && officialQuotaKeys(modelDisplay, officialQuota, quotaBucket).some(({ key, label }) => label === "5h" && officialQuota[key]?.disabled === true);
    if (official.selected && cacheInfo?.selected && !blocksLegacy5h && cacheIsFresh(cache, now)) {
      return mergeFreshCacheQuota(official, cacheInfo);
    }
    return official;
  }
  if (cacheInfo !== null) {
    return cacheInfo;
  }
  return noQuota();
}
function cacheQuotaInfo(cache, modelDisplay) {
  const [quota, ok] = matchModel(cache, modelDisplay);
  if (!ok || quota === null) {
    return null;
  }
  const usagePct = usagePercent(quota);
  const reset = usagePct > 0 ? formatResetClock(quota.resetTime) : "";
  return quotaDisplay([{ label: "", usagePct, reset }]);
}
var windowResetDriftMs = 60 * 1e3;
function liveCachedBuckets(cache, now) {
  if (!cache?.quota || typeof cache.quota !== "object") {
    return null;
  }
  const live = {};
  for (const [key, bucket] of Object.entries(cache.quota)) {
    if (!bucket) continue;
    if (bucket.disabled === true) {
      if (cacheIsFresh(cache, now)) live[key] = { disabled: true };
      continue;
    }
    const remaining = bucket.remaining_fraction;
    const amount = bucket.remaining_amount;
    const resetRaw = bucket.reset_time;
    const resetOmitted = resetRaw === void 0 || resetRaw === "";
    const reset = resetOmitted ? 0 : typeof resetRaw === "string" ? Date.parse(resetRaw) : Number.NaN;
    const fractionValid = typeof remaining === "number" && Number.isFinite(remaining) && remaining >= 0 && remaining <= 1;
    if (!fractionValid && !validQuotaAmount(amount) || !Number.isFinite(reset)) {
      continue;
    }
    const reading = {
      ...fractionValid ? { remaining_fraction: remaining } : { remaining_amount: amount },
      ...resetOmitted ? {} : { reset_time: resetRaw }
    };
    if (isUnsetResetTime(reset)) {
      if (remaining === 1 || !fractionValid && cacheIsFresh(cache, now)) {
        live[key] = reading;
      }
      continue;
    }
    if (reset <= now.getTime()) {
      continue;
    }
    live[key] = { ...reading, reset_in_seconds: Math.trunc((reset - now.getTime()) / 1e3) };
  }
  return Object.keys(live).length > 0 ? live : null;
}
function mergeQuotaBuckets(official, cached, now, cacheTimestamp) {
  const merged = { ...official };
  for (const [key, fromCache] of Object.entries(cached)) {
    const fromPayload = Object.prototype.hasOwnProperty.call(official, key) ? official[key] : void 0;
    if (fromPayload && (fromPayload.disabled === true || fromCache.disabled === true)) {
      continue;
    }
    const payloadAmount = absoluteReading(fromPayload);
    const cacheAmount = absoluteReading(fromCache);
    if (!fromPayload || !Number.isFinite(fromPayload.remaining_fraction) && payloadAmount === void 0) {
      merged[key] = fromCache;
      continue;
    }
    const percentages = payloadAmount === void 0 && cacheAmount === void 0;
    const payloadRemaining = payloadAmount ?? fromPayload.remaining_fraction ?? 1;
    const cacheRemaining = cacheAmount ?? fromCache.remaining_fraction ?? 1;
    const payloadReset = typeof fromPayload.reset_time === "string" ? Date.parse(fromPayload.reset_time) : Number.NaN;
    const cacheReset = typeof fromCache.reset_time === "string" ? Date.parse(fromCache.reset_time) : Number.NaN;
    const payloadUnset = isUnsetResetTime(payloadReset);
    const payloadHasLiveSeconds = Number.isFinite(fromPayload.reset_in_seconds) && (fromPayload.reset_in_seconds ?? 0) > 0;
    const payloadHasReset = Number.isFinite(payloadReset) && payloadReset > 0;
    const cacheHasReset = Number.isFinite(cacheReset) && cacheReset > 0;
    if (percentages && payloadRemaining < 1 && payloadUnset && !payloadHasLiveSeconds) {
      if (cacheHasReset) {
        merged[key] = fromCache;
      }
      continue;
    }
    const payloadEnded = payloadHasReset && payloadReset <= now.getTime();
    if (payloadEnded) {
      if (cacheHasReset) {
        merged[key] = fromCache;
      } else if (typeof cacheTimestamp === "string") {
        const cacheTimeMs = Date.parse(cacheTimestamp);
        if (Number.isFinite(cacheTimeMs) && cacheTimeMs >= payloadReset && cacheTimeMs <= now.getTime()) {
          merged[key] = fromCache;
        }
      }
      continue;
    }
    if (payloadAmount === void 0 !== (cacheAmount === void 0)) {
      continue;
    }
    if (!percentages && !cacheHasReset && (payloadHasReset || payloadHasLiveSeconds)) {
      continue;
    }
    const bothConsumed = !percentages || payloadRemaining < 1 && cacheRemaining < 1;
    if (bothConsumed && payloadHasReset && cacheHasReset && payloadReset - cacheReset > windowResetDriftMs) {
      continue;
    }
    if (cacheRemaining <= payloadRemaining) {
      merged[key] = fromCache;
    }
  }
  return merged;
}
function absoluteReading(bucket) {
  return bucket && !Number.isFinite(bucket.remaining_fraction) && validQuotaAmount(bucket.remaining_amount) ? bucket.remaining_amount : void 0;
}
function cacheIsFresh(cache, now) {
  if (!cache?.timestamp) {
    return false;
  }
  const cacheTime = new Date(cache.timestamp);
  if (Number.isNaN(cacheTime.getTime())) {
    return false;
  }
  return now.getTime() - cacheTime.getTime() <= 5 * 60 * 1e3;
}
function officialQuotaInfo(officialQuota, modelDisplay, plan = officialQuota, quotaBucket) {
  if (!officialQuota) {
    return null;
  }
  const keys = officialQuotaKeys(modelDisplay, plan ?? officialQuota, quotaBucket);
  const buckets = [];
  let sawKnownBucket = false;
  for (const { key, label } of keys) {
    if (!Object.prototype.hasOwnProperty.call(officialQuota, key)) {
      continue;
    }
    sawKnownBucket = true;
    const bucket = officialQuota[key];
    if (!bucket || bucket.disabled === true) continue;
    if (Number.isFinite(bucket.remaining_fraction)) {
      const usagePct = usagePercent({
        remainingFraction: bucket.remaining_fraction ?? 1,
        resetTime: bucket.reset_time ?? ""
      });
      const reset = usagePct > 0 ? formatOfficialReset(bucket) : "";
      buckets.push({ label, usagePct, reset });
    } else if (validQuotaAmount(bucket.remaining_amount)) {
      buckets.push({ label, remainingAmount: bucket.remaining_amount, reset: formatOfficialReset(bucket) });
    }
  }
  if (buckets.length === 0) {
    return sawKnownBucket ? noQuota() : null;
  }
  return quotaDisplay(buckets);
}
function mergeFreshCacheQuota(official, cache) {
  const cacheWindow = cache.selected;
  const cachedPercent = cacheWindow?.usagePct;
  if (cacheWindow === null || cachedPercent === void 0) {
    return official;
  }
  const windows = official.windows.map((window) => {
    if (window.label !== "5h" || window.usagePct === void 0) {
      return window;
    }
    if (cachedPercent <= window.usagePct) {
      return window;
    }
    return { label: window.label, usagePct: cachedPercent, reset: cacheWindow.reset };
  });
  const hasFiveHourWindow = windows.some((window) => window.label === "5h");
  if (!hasFiveHourWindow && official.selected?.usagePct !== void 0 && cachedPercent > official.selected.usagePct) {
    return cache;
  }
  return quotaDisplay(windows);
}
function quotaDisplay(windows) {
  const used = (window) => window.remainingAmount === 0 ? 100 : window.usagePct ?? -1;
  let selected = windows[0] ?? null;
  for (const window of windows.slice(1)) {
    if (used(window) > used(selected)) {
      selected = window;
    }
  }
  return { selected, windows };
}
function noQuota() {
  return { selected: null, windows: [] };
}
var argonWeeklyKey = "gemini-argon-wtu-weekly";
var geminiPlanKeys = ["gemini-5h", "gemini-weekly", argonWeeklyKey];
function quotaKeysFromBucket(quotaBucket) {
  const fiveHour = quotaBucket.match(/^(.+)([-_])5h$/i);
  if (fiveHour) {
    return [
      { key: quotaBucket, label: "5h" },
      { key: `${fiveHour[1]}${fiveHour[2]}weekly`, label: "W" }
    ];
  }
  const weekly = quotaBucket.match(/^(.+)([-_])weekly$/i);
  if (weekly) {
    return [
      { key: `${weekly[1]}${weekly[2]}5h`, label: "5h" },
      { key: quotaBucket, label: "W" }
    ];
  }
  if (/(?:^|[-_])7d$/i.test(quotaBucket)) {
    return [{ key: quotaBucket, label: "W" }];
  }
  return [{ key: quotaBucket, label: "" }];
}
function officialQuotaKeys(modelDisplay, quota, quotaBucket) {
  const explicit = typeof quotaBucket === "string" ? quotaBucket.trim() : "";
  if (explicit !== "") {
    return quotaKeysFromBucket(explicit);
  }
  const normalized = modelDisplay.toLowerCase();
  if (normalized.includes("claude") || normalized.includes("gpt") || normalized.includes("oss")) {
    return [{ key: "3p-5h", label: "5h" }, { key: "3p-weekly", label: "W" }];
  }
  if (normalized.includes("argon") && !normalized.includes("orchestrator") && Object.prototype.hasOwnProperty.call(quota, argonWeeklyKey)) {
    return [{ key: argonWeeklyKey, label: "W" }];
  }
  return [{ key: "gemini-5h", label: "5h" }, { key: "gemini-weekly", label: "W" }];
}
function formatResetClock(reset) {
  if (typeof reset !== "string" || reset === "") {
    return "";
  }
  const target = new Date(reset.replace("Z", "+00:00"));
  if (Number.isNaN(target.getTime()) || target.getTime() <= 0) {
    return "";
  }
  return `${pad2(target.getHours())}:${pad2(target.getMinutes())}`;
}
function formatOfficialReset(bucket) {
  if (Number.isFinite(bucket.reset_in_seconds) && (bucket.reset_in_seconds ?? 0) > 0) {
    return formatResetDuration(bucket.reset_in_seconds ?? 0);
  }
  return formatResetClock(bucket.reset_time ?? "");
}
function formatResetDuration(seconds) {
  let totalMinutes = Math.max(0, Math.trunc(seconds / 60));
  const days = Math.trunc(totalMinutes / (24 * 60));
  totalMinutes -= days * 24 * 60;
  const hours = Math.trunc(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (days > 0) {
    return `${formatInt(days)}d ${formatInt(hours)}h`;
  }
  if (hours > 0) {
    return `${formatInt(hours)}h ${formatInt(minutes)}m`;
  }
  return `${formatInt(minutes)}m`;
}
function contextValue(config, ctx, pct) {
  const tokens = tokenDetail(ctx);
  switch (config.contextValue) {
    case "tokens":
      if (tokens !== "") {
        return tokens.replace(/^\(/, "").replace(/\)$/, "");
      }
      break;
    case "both":
      if (tokens !== "") {
        return `${formatInt(pct)}% ${tokens}`;
      }
      break;
  }
  return `${formatInt(pct)}%`;
}
function contextPercent(ctx) {
  const inputTokens = ctx?.total_input_tokens ?? 0;
  const windowSize = ctx?.context_window_size ?? 0;
  if (Number.isFinite(inputTokens) && Number.isFinite(windowSize) && inputTokens > 0 && windowSize > 0) {
    return clampInt(Math.trunc(inputTokens / windowSize * 100 + 0.5));
  }
  const upstream = ctx?.used_percentage ?? 0;
  if (!Number.isFinite(upstream)) {
    return 0;
  }
  return clampInt(Math.trunc(upstream + 0.5));
}
function compactWindowLabel(config, window) {
  const prefix = window.label === "W" ? "7d" : window.label || "Usage";
  const rawVal = usageValue(config, window, true);
  const val = window.usagePct !== void 0 ? colorize(rawVal, percentageColor(window.usagePct), config.color) : rawVal;
  const reset = window.reset !== "" ? colorize(inlineResetSuffix(config, window.reset), colorMuted, config.color) : "";
  return `${colorize(`${prefix}:`, colorMuted, config.color)} ${val}${reset}`;
}
function compactQuotaSegments(config, quota) {
  if (quota.windows.length > 0) {
    return quota.windows.map((window) => compactWindowLabel(config, window));
  }
  return quota.selected !== null ? [compactWindowLabel(config, quota.selected)] : [];
}
function usageLabel(config, quota, withBar) {
  if (config.usageStyle === "compact") {
    const segments = compactQuotaSegments(config, quota);
    return segments.join(" \u2502 ");
  }
  if (quota.windows.length > 1) {
    return `Usage ${quota.windows.map((window2) => usageWindowLabel(config, window2, withBar)).join(" |  ")}`;
  }
  const window = quota.selected;
  if (window === null) return "";
  const reset = window.reset === "" ? "" : resetSuffix(config, window.reset);
  return `Usage ${quotaBar(config, window, withBar)}${usageValue(config, window)}${reset}`;
}
function usageWindowLabel(config, window, withBar) {
  return quotaBar(config, window, withBar, 10) + usageValue(config, window, true) + inlineResetSuffix(config, window.reset);
}
function quotaBar(config, window, withBar, width) {
  return withBar && config.showProgressBar && window.usagePct !== void 0 ? `${usageBar(config, window.usagePct, width)} ` : "";
}
function usageValue(config, window, inline = false) {
  if (window.remainingAmount !== void 0) return `${formatQuotaAmount(window.remainingAmount)} left`;
  if (config.usageValue === "remaining") {
    return `${formatInt(100 - window.usagePct)}%${inline ? "" : " left"}`;
  }
  return `${formatInt(window.usagePct)}%`;
}
function usageBar(config, usagePct, width = 8) {
  const fillPct = config.usageValue === "remaining" ? 100 - usagePct : usagePct;
  return progressBarWithColor(fillPct, usagePct, width, config.color);
}
function tokenDetail(ctx) {
  const total = ctx?.total_input_tokens;
  const windowSize = ctx?.context_window_size ?? 0;
  if (typeof total !== "number" || total <= 0 || windowSize <= 0) {
    return "";
  }
  return `(${formatTokens(total)}/${formatTokens(windowSize)})`;
}
function formatTokens(n) {
  if (n >= 999500) {
    if (n % 1e6 === 0) {
      return `${formatInt(n / 1e6)}M`;
    }
    return `${Number((n / 1e6).toFixed(1))}M`;
  }
  if (n >= 1e3) {
    return `${formatInt((n + 500) / 1e3)}k`;
  }
  return formatInt(n);
}
function progressBar(pct, width, color) {
  return progressBarWithColor(pct, pct, width, color);
}
function progressBarWithColor(fillPct, colorPct, width, color) {
  fillPct = clampInt(fillPct);
  colorPct = clampInt(colorPct);
  let filled = Math.trunc(fillPct / 100 * width + 0.5);
  if (filled < 0) filled = 0;
  if (filled > width) filled = width;
  const bar = `${"\u2588".repeat(filled)}${"\u2591".repeat(width - filled)}`;
  if (!color) {
    return bar;
  }
  return colorize(bar, percentageColor(colorPct), true);
}
function percentageColor(pct) {
  if (pct >= 90) return colorRed;
  if (pct >= 75) return colorOrange;
  if (pct >= 50) return colorYellow;
  return colorGreen;
}
function state(raw) {
  const text = typeof raw === "string" ? raw : "";
  switch (text.toLowerCase()) {
    case "":
    case "idle":
      return "Idle";
    case "thinking":
      return "Thinking";
    case "working":
      return "Working";
    case "tool_use":
      return "Tool";
    case "reviewing":
      return "Reviewing";
    case "initializing":
      return "Initializing";
    case "authenticating":
      return "Auth";
    case "error":
      return "Error";
    default:
      return title(text.replace(/_/g, " "));
  }
}
function stateColor(label) {
  switch (label) {
    case "Idle":
      return colorGreen;
    case "Thinking":
    case "Working":
    case "Tool":
    case "Reviewing":
      return colorYellow;
    case "Error":
      return colorRed;
    case "Auth":
    case "Initializing":
      return colorCyan;
    default:
      return colorCyan;
  }
}
function colorize(input, colorCode, enabled) {
  if (!enabled || input === "") {
    return input;
  }
  return `${colorCode}${input}${colorReset}`;
}
function join(...parts) {
  return parts.filter((part) => part !== "").join("  ");
}
function joinHeader(...parts) {
  return parts.filter((part) => part !== "").join(" \u2502 ");
}
function fit(input, width) {
  if (width <= 0 || visibleLen(input) <= width) {
    return input;
  }
  return truncateColumns(input, width);
}
function clampInt(n) {
  if (n < 0) return 0;
  if (n > 100) return 100;
  return n;
}
function formatInt(n) {
  return Math.trunc(n).toString(10);
}
function pad2(n) {
  if (n < 10) {
    return `0${formatInt(n)}`;
  }
  return formatInt(n);
}
function title(raw) {
  const fields = raw.trim().split(/\s+/).filter(Boolean);
  for (let i = 0; i < fields.length; i++) {
    const runes = Array.from(fields[i].toLowerCase());
    if (runes.length > 0 && runes[0] >= "a" && runes[0] <= "z") {
      runes[0] = runes[0].toUpperCase();
    }
    fields[i] = runes.join("");
  }
  if (fields.length === 0) {
    return "Active";
  }
  return fields.join(" ");
}

// src/tokenMetrics.ts
var import_node_fs8 = __toESM(require("node:fs"));
var import_node_os4 = __toESM(require("node:os"));
var import_node_path7 = __toESM(require("node:path"));
var import_node_url = require("node:url");
var safeConversationId2 = /^[0-9A-Za-z_-]{1,128}$/;
var cachedSqlite;
function sqliteSupported(version2 = process.versions.node) {
  const [major, minor] = version2.split(".").map(Number);
  return major > 23 || major === 23 && minor >= 4 || major === 22 && minor >= 13;
}
function defaultLoadSqlite() {
  if (cachedSqlite !== void 0) return cachedSqlite;
  if (!sqliteSupported()) return cachedSqlite = null;
  const orig = process.emitWarning;
  process.emitWarning = ((w, ...rest) => {
    if ((typeof w === "string" ? w : w?.message ?? "").includes("SQLite")) return;
    return orig.call(process, w, ...rest);
  });
  try {
    const mod = require("node:sqlite");
    cachedSqlite = typeof mod?.DatabaseSync === "function" ? mod : null;
  } catch {
    cachedSqlite = null;
  } finally {
    process.emitWarning = orig;
  }
  return cachedSqlite;
}
function resolveConversationDbPath(id, homedir = import_node_os4.default.homedir(), conversationsDir) {
  if (typeof id !== "string" || !safeConversationId2.test(id)) return null;
  const dir = conversationsDir || (homedir ? import_node_path7.default.join(homedir, ".gemini", "antigravity-cli", "conversations") : "");
  return dir ? import_node_path7.default.join(dir, `${id}.db`) : null;
}
function collectTokenMetrics(payload, opts) {
  if (!payload || !opts.includeCounts && !opts.includeSpeed) return null;
  const dbPath = resolveConversationDbPath(payload.conversation_id, opts.homedir, opts.conversationsDir);
  if (!dbPath || !isFile(dbPath)) return null;
  try {
    const sqlite = (opts.loadSqlite ?? defaultLoadSqlite)();
    if (!sqlite) return null;
    return readMetrics(sqlite, dbPath, opts);
  } catch {
    return null;
  }
}
function finalizeMetrics(opts, prompt, reply, cacheRead, generated, last, model, fallbackSpeed) {
  const total = prompt + reply;
  if (![total, generated].every(Number.isSafeInteger)) return null;
  const outputTokens = Math.min(generated, total), inputTokens = total - outputTokens;
  let ttftSeconds, tokensPerSecond;
  if (opts.includeSpeed && last) {
    const ttft = last.ttftSeconds;
    if (ttft !== void 0 && ttft > 0 && ttft <= 600) ttftSeconds = ttft;
    tokensPerSecond = decodeSpeed(last) ?? fallbackSpeed;
  }
  const hasCounts = opts.includeCounts && total > 0;
  if (!hasCounts && ttftSeconds === void 0 && tokensPerSecond === void 0) return null;
  return {
    inputTokens: opts.includeCounts ? inputTokens : 0,
    cacheHitRatio: hasCounts ? cacheRead / prompt : void 0,
    outputTokens: opts.includeCounts ? outputTokens : 0,
    ttftSeconds,
    tokensPerSecond,
    model
  };
}
function aggregateForward(rows, opts) {
  let prompt = 0, reply = 0, cacheRead = 0, generated = 0;
  let last = null, decoded = false, model;
  const speeds = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const data = typeof row === "object" && row !== null ? row.data : null;
    const d = data instanceof Uint8Array ? decodeGenMetadata(data) : null;
    if (!d) continue;
    const size = d.inputTokens + d.cacheReadTokens;
    if (!Number.isSafeInteger(size)) return null;
    if (size > 0) {
      if (size < prompt / 2) generated = 0;
      generated += d.outputTokens;
      prompt = size;
      reply = d.outputTokens;
      cacheRead = d.cacheReadTokens;
      model = d.outputTokens > 0 ? d.model : void 0;
      decoded = true;
      if (d.outputTokens > 0) {
        last = d;
        const speed = decodeSpeed(d);
        if (speed !== void 0 && d.model !== void 0) speeds.set(d.model, speed);
      }
    }
  }
  if (!decoded) return null;
  const fallbackSpeed = last && last.model !== void 0 ? speeds.get(last.model) : void 0;
  return finalizeMetrics(opts, prompt, reply, cacheRead, generated, last, model, fallbackSpeed);
}
var firstChunkSeconds = 1;
var minTimedSeconds = 0.5;
function decodeSpeed(d) {
  const gen = d.genDurationSeconds;
  if (gen === void 0 || gen < minTimedSeconds) return void 0;
  const tps = d.outputTokens / (gen + firstChunkSeconds);
  return tps > 0 && tps <= 5e3 ? tps : void 0;
}
function immutableUri(href) {
  return `${href.replace(/^file:\/\/(?=[^/])/, "file:////")}?immutable=1`;
}
function isIndexedRow(row) {
  if (typeof row !== "object" || row === null) return false;
  const idx = row.idx;
  return typeof idx === "number" && Number.isFinite(idx);
}
function readMetrics(sqlite, dbPath, opts) {
  const stamp = () => {
    const { size, mtimeNs, ino } = import_node_fs8.default.statSync(dbPath, { bigint: true });
    return [size, mtimeNs, ino].join();
  };
  const before = stamp();
  const live = isFile(`${dbPath}-wal`);
  if (live !== isFile(`${dbPath}-shm`)) return null;
  let db;
  try {
    db = new sqlite.DatabaseSync(live ? dbPath : immutableUri((0, import_node_url.pathToFileURL)(dbPath).href), { readOnly: true });
    const latestOnly = opts.latestOnly === true || !opts.includeCounts;
    const initialLimit = latestOnly ? 8 : 64;
    const pageLimit = latestOnly ? 32 : 128;
    const firstPage = db.prepare("SELECT idx, data FROM gen_metadata ORDER BY idx DESC LIMIT ?").all(initialLimit);
    if (firstPage.length === 0) return null;
    if (!isIndexedRow(firstPage[0])) {
      const result = aggregateForward(firstPage, opts);
      return live || stamp() === before ? result : null;
    }
    let prompt = 0, reply = 0, cacheRead = 0, generated = 0;
    let decoded = false, model;
    let last = null;
    let fallbackSpeed;
    let newerSize = null;
    let compactionFound = false;
    const nextStmt = db.prepare("SELECT idx, data FROM gen_metadata WHERE idx < ? ORDER BY idx DESC LIMIT ?");
    let page = firstPage;
    let currentLimit = initialLimit;
    while (page.length > 0) {
      let minIdx;
      let stop = false;
      for (const row of page) {
        if (!isIndexedRow(row)) return null;
        minIdx = row.idx;
        const data = row.data;
        const d = data instanceof Uint8Array ? decodeGenMetadata(data) : null;
        if (!d) continue;
        const size = d.inputTokens + d.cacheReadTokens;
        if (!Number.isSafeInteger(size)) return null;
        if (size <= 0) continue;
        if (!decoded) {
          prompt = size;
          reply = d.outputTokens;
          cacheRead = d.cacheReadTokens;
          model = d.outputTokens > 0 ? d.model : void 0;
          decoded = true;
        }
        if (!latestOnly && !compactionFound) {
          if (newerSize !== null && newerSize < size / 2) {
            compactionFound = true;
          } else {
            generated += d.outputTokens;
            if (!Number.isSafeInteger(generated)) return null;
            newerSize = size;
          }
        }
        if (d.outputTokens > 0) {
          if (last === null) {
            last = d;
          } else if (opts.includeSpeed && fallbackSpeed === void 0 && decodeSpeed(last) === void 0 && last.model !== void 0 && d.model === last.model) {
            fallbackSpeed = decodeSpeed(d);
          }
        }
        const countsDone = latestOnly ? decoded : compactionFound;
        const needsFallback = Boolean(
          opts.includeSpeed && last !== null && decodeSpeed(last) === void 0 && last.model !== void 0 && fallbackSpeed === void 0
        );
        const speedDone = !opts.includeSpeed || last !== null && !needsFallback;
        if (countsDone && speedDone) {
          stop = true;
          break;
        }
      }
      if (stop || page.length < currentLimit || minIdx === void 0) break;
      currentLimit = pageLimit;
      page = nextStmt.all(minIdx, pageLimit);
    }
    if (!live && stamp() !== before) return null;
    if (!decoded) return null;
    return finalizeMetrics(opts, prompt, reply, cacheRead, generated, last, model, fallbackSpeed);
  } finally {
    try {
      db?.close();
    } catch {
    }
  }
}
function decodeGenMetadata(bytes) {
  if (bytes.length === 0) return null;
  let inner = null;
  if (!scanProto(bytes, (f, w, _v, s) => {
    if (f === 1 && w === 2 && s) inner = s;
  }) || !inner) return null;
  let usage2 = null, ttft = null, gen = null, name = "";
  if (!scanProto(inner, (f, w, _v, s) => {
    if (w !== 2 || !s) return;
    if (f === 4) usage2 = s;
    else if (f === 11) ttft = s;
    else if (f === 12) gen = s;
    else if (f === 21) name = Buffer.from(s).toString("utf8");
  }) || !usage2) return null;
  let inputTokens = 0, outputTokens = 0, cacheReadTokens = 0, valid = true;
  if (!scanProto(usage2, (f, w, v) => {
    if (f !== 2 && f !== 3 && f !== 5) return;
    const n = w === 0 && v !== void 0 ? safeNonNeg(v) : null;
    if (n === null) {
      valid = false;
      return;
    }
    if (f === 2) inputTokens = n;
    else if (f === 3) outputTokens = n;
    else cacheReadTokens = n;
  }) || !valid) return null;
  return {
    inputTokens,
    outputTokens,
    cacheReadTokens,
    ttftSeconds: ttft ? decodeDuration(ttft) : void 0,
    genDurationSeconds: gen ? decodeDuration(gen) : void 0,
    // It ends up in the terminal, so only short printable ASCII is taken as a name.
    model: /^[\x20-\x7e]{1,64}$/.test(name) ? name : void 0
  };
}
function decodeDuration(bytes) {
  let seconds = 0, nanos = 0, valid = true;
  const ok = scanProto(bytes, (f, w, v) => {
    if (w !== 0 || v === void 0 || f !== 1 && f !== 2) return;
    const n = safeNonNeg(v);
    if (n === null) {
      valid = false;
      return;
    }
    if (f === 1) seconds = n;
    else nanos = n;
  });
  return ok && valid && nanos < 1e9 ? seconds + nanos / 1e9 : void 0;
}
function scanProto(bytes, onField) {
  let off = 0;
  while (off < bytes.length) {
    const key = readVarint(bytes, off);
    if (!key) return false;
    off = key.next;
    const f = Number(key.val >> 3n), w = Number(key.val & 7n);
    if (f <= 0 || !Number.isSafeInteger(f)) return false;
    if (w === 0) {
      const v = readVarint(bytes, off);
      if (!v) return false;
      off = v.next;
      onField(f, 0, v.val);
    } else if (w === 1 || w === 5) {
      const step = w === 1 ? 8 : 4;
      if (off + step > bytes.length) return false;
      off += step;
    } else if (w === 2) {
      const len = readVarint(bytes, off), size = len ? safeNonNeg(len.val) : null;
      if (!len || size === null || len.next + size > bytes.length) return false;
      off = len.next;
      onField(f, 2, void 0, bytes.subarray(off, off + size));
      off += size;
    } else return false;
  }
  return true;
}
function readVarint(bytes, off) {
  let val = 0n, shift = 0n;
  while (off < bytes.length) {
    const b = bytes[off++];
    if (shift === 63n && b > 1) return null;
    val |= BigInt(b & 127) << shift;
    if ((b & 128) === 0) return { val, next: off };
    if ((shift += 7n) > 63n) return null;
  }
  return null;
}
function isFile(p) {
  try {
    return import_node_fs8.default.statSync(p).isFile();
  } catch {
    return false;
  }
}
var safeNonNeg = (v) => v >= 0n && v <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(v) : null;

// src/workspaceEnv.ts
var import_node_fs9 = __toESM(require("node:fs"));
var import_node_os5 = __toESM(require("node:os"));
var import_node_path8 = __toESM(require("node:path"));
var ruleFilenames = ["AGENTS.md", "GEMINI.md", "CLAUDE.md"];
var agentDirNames = [".agents", ".agent", "_agents", "_agent"];
function isFile2(filePath) {
  try {
    return import_node_fs9.default.statSync(filePath).isFile();
  } catch {
    return false;
  }
}
function isDir(dirPath) {
  try {
    return import_node_fs9.default.statSync(dirPath).isDirectory();
  } catch {
    return false;
  }
}
function exists(targetPath) {
  try {
    import_node_fs9.default.accessSync(targetPath);
    return true;
  } catch {
    return false;
  }
}
function readJsonObject(filePath) {
  try {
    const raw = import_node_fs9.default.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(stripBom(raw));
    return parsed !== null && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}
function collectMcpNamesFromFile(filePath, target) {
  const parsed = readJsonObject(filePath);
  if (!parsed) return;
  const servers = parsed.mcpServers;
  if (servers === null || typeof servers !== "object" || Array.isArray(servers)) return;
  for (const [name, value] of Object.entries(servers)) {
    if (!name.trim()) continue;
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      if (value.disabled === true) continue;
    }
    target.add(name.trim());
  }
}
function collectHooksFromFile(filePath, seen) {
  const parsed = readJsonObject(filePath);
  if (!parsed) return;
  for (const [name, value] of Object.entries(parsed)) {
    if (!name.trim()) continue;
    if (value === null || typeof value !== "object" || Array.isArray(value)) continue;
    if (value.enabled === false) continue;
    seen.add(`${filePath}::${name}`);
  }
}
function collectMarkdownFiles(dirPath, seen) {
  let count = 0;
  let entries;
  try {
    entries = import_node_fs9.default.readdirSync(dirPath, { withFileTypes: true });
  } catch {
    return 0;
  }
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".md")) continue;
    const full = import_node_path8.default.join(dirPath, entry.name);
    if (!seen.has(full)) {
      seen.add(full);
      count += 1;
    }
  }
  return count;
}
function walkAncestors(startDir, stopDir, maxLevels) {
  const dirs = [];
  let current = import_node_path8.default.resolve(startDir);
  const resolvedStop = stopDir ? import_node_path8.default.resolve(stopDir) : "";
  for (let i = 0; i < maxLevels; i += 1) {
    dirs.push(current);
    if (exists(import_node_path8.default.join(current, ".git"))) break;
    if (resolvedStop && current === resolvedStop) break;
    const parent = import_node_path8.default.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  return dirs;
}
function collectWorkspaceEnv(opts = {}) {
  const homedir = opts.homedir ?? import_node_os5.default.homedir();
  const maxLevels = opts.maxLevels ?? 12;
  const seenRulePaths = /* @__PURE__ */ new Set();
  const ruleKindCounts = /* @__PURE__ */ new Map();
  const mcpNames = /* @__PURE__ */ new Set();
  const seenHooks = /* @__PURE__ */ new Set();
  const addRuleFile = (filePath, label) => {
    const resolved = import_node_path8.default.resolve(filePath);
    if (seenRulePaths.has(resolved) || !isFile2(resolved)) return;
    seenRulePaths.add(resolved);
    ruleKindCounts.set(label, (ruleKindCounts.get(label) ?? 0) + 1);
  };
  if (opts.cwd && isDir(opts.cwd)) {
    const ancestors = walkAncestors(opts.cwd, homedir, maxLevels);
    for (const dir of ancestors) {
      for (const name of ruleFilenames) {
        addRuleFile(import_node_path8.default.join(dir, name), name);
      }
      for (const agentDir of agentDirNames) {
        const base = import_node_path8.default.join(dir, agentDir);
        if (!isDir(base)) continue;
        const added = collectMarkdownFiles(import_node_path8.default.join(base, "rules"), seenRulePaths);
        if (added > 0) {
          ruleKindCounts.set("rules", (ruleKindCounts.get("rules") ?? 0) + added);
        }
        collectMcpNamesFromFile(import_node_path8.default.join(base, "mcp_config.json"), mcpNames);
        collectHooksFromFile(import_node_path8.default.join(base, "hooks.json"), seenHooks);
      }
    }
  }
  if (homedir) {
    const globalConfig = import_node_path8.default.join(homedir, ".gemini", "config");
    if (isDir(globalConfig)) {
      for (const name of ruleFilenames) {
        addRuleFile(import_node_path8.default.join(globalConfig, name), name);
      }
      const added = collectMarkdownFiles(import_node_path8.default.join(globalConfig, "rules"), seenRulePaths);
      if (added > 0) {
        ruleKindCounts.set("rules", (ruleKindCounts.get("rules") ?? 0) + added);
      }
      collectMcpNamesFromFile(import_node_path8.default.join(globalConfig, "mcp_config.json"), mcpNames);
      collectHooksFromFile(import_node_path8.default.join(globalConfig, "hooks.json"), seenHooks);
      const pluginsDir = import_node_path8.default.join(globalConfig, "plugins");
      if (isDir(pluginsDir)) {
        try {
          const entries = import_node_fs9.default.readdirSync(pluginsDir, { withFileTypes: true }).slice(0, 50);
          for (const entry of entries) {
            if (!entry.isDirectory()) continue;
            const pluginRoot = import_node_path8.default.join(pluginsDir, entry.name);
            collectMcpNamesFromFile(import_node_path8.default.join(pluginRoot, "mcp_config.json"), mcpNames);
            collectHooksFromFile(import_node_path8.default.join(pluginRoot, "hooks.json"), seenHooks);
          }
        } catch {
        }
      }
    }
  }
  let ruleLabel = "rules";
  if (ruleKindCounts.size === 1) {
    ruleLabel = [...ruleKindCounts.keys()][0];
  } else if (ruleKindCounts.size > 1) {
    const namedDocs = ruleFilenames.filter((name) => (ruleKindCounts.get(name) ?? 0) > 0);
    if (namedDocs.length === 1 && (ruleKindCounts.get("rules") ?? 0) === 0) {
      ruleLabel = namedDocs[0];
    }
  }
  return {
    ruleFiles: seenRulePaths.size,
    ruleLabel,
    mcpCount: mcpNames.size,
    mcpNames: [...mcpNames].sort(),
    hookCount: seenHooks.size
  };
}

// src/doctor.ts
var iconProbe = [
  { glyph: "\uEE9C", label: "model" },
  { glyph: "\uF0A3", label: "plan" },
  { glyph: "\uE725", label: "branch" },
  { glyph: "\uF07C", label: "folder" }
];
var nerdFontPattern = /nerd[\s_-]*font|nf-[a-z]/i;
function collectDoctorReport(deps) {
  const config = resolveConfig(deps);
  const [nerdFont, nerdFontMatches] = scanNerdFont(deps);
  const statusline = readStatusline(deps);
  const suggested = config.path ?? homeConfigPath(deps);
  const [installedPluginStatus, installedPlugin] = readInstalledPlugin(deps);
  return {
    version: deps.version,
    homedir: deps.homedir,
    nodeVersion: deps.nodeVersion,
    nodeOk: nodeMajor(deps.nodeVersion) >= 18,
    ...deps.bunVersion ? { bunVersion: deps.bunVersion } : {},
    platform: deps.platform,
    statuslineCommand: statusline.command,
    statuslineEnabled: statusline.enabled,
    statuslineWired: statusline.wired,
    statuslinePadding: statusline.padding,
    statuslineStackWithDefault: statusline.stackWithDefault,
    configPath: config.path,
    suggestedConfigPath: suggested,
    userConfigPath: homeConfigPath(deps),
    configInPluginDir: config.path !== null && deps.pluginConfigPaths.includes(config.path),
    showIcons: config.value.showIcons,
    terminal: detectTerminal(deps.env),
    remoteSession: Boolean(deps.env.SSH_CONNECTION || deps.env.SSH_TTY),
    nerdFont,
    nerdFontMatches,
    installedPlugin,
    installedPluginStatus,
    // A status line owned by another tool is not ours to rewire, so the comparison only applies when
    // the command runs agy-hud at all.
    statuslineRunsInstalled: statusline.wired ? runsInstalledCopy(statusline.command, installedPlugin, deps.homedir, deps.platform) : null
  };
}
function readInstalledPlugin(deps) {
  const raw = deps.pluginList ? deps.pluginList() : null;
  if (raw === null) {
    return ["unknown", null];
  }
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return ["unknown", null];
  }
  if (!Array.isArray(parsed)) {
    return ["unknown", null];
  }
  const entry = parsed.find((item) => item?.name === "agy-hud");
  if (entry === void 0) {
    return ["not-installed", null];
  }
  if (typeof entry.path !== "string" || entry.path === "") {
    return ["unknown", null];
  }
  return ["found", {
    version: typeof entry.version === "string" ? entry.version : "",
    path: entry.path,
    enabled: entry.enabled !== false
  }];
}
function runsInstalledCopy(command, plugin, homedir, platform) {
  if (command === null || plugin === null) {
    return null;
  }
  const windows = platform === "win32";
  const fold = windows ? (text) => text.split("\\").join("/").toLowerCase() : (text) => text;
  const home = fold(homedir).replace(/\/$/, "");
  let expanded = fold(command);
  if (home !== "") {
    expanded = expanded.replace(/(^|\s)~\//g, (_, lead) => `${lead}${home}/`);
    for (const token of windows ? ["${HOME}/", "$HOME/", "%USERPROFILE%/"] : ["${HOME}/", "$HOME/"]) {
      expanded = expanded.split(fold(token)).join(`${home}/`);
    }
  }
  const pluginPath = fold(plugin.path);
  const root = pluginPath.endsWith("/") ? pluginPath : `${pluginPath}/`;
  return ["dist/agy-hud.js", "hooks/status-line.sh", "hooks/status-line.cmd"].some((entry) => {
    const parts = expanded.split(`${root}${entry}`);
    return parts.slice(1).some((after, i) => /(?:^|["'\s])$/.test(parts[i]) && /^(?:["'\s]|$)/.test(after));
  });
}
function detectTerminal(env) {
  if (env.TERM_PROGRAM) {
    return env.TERM_PROGRAM;
  }
  if (env.WT_SESSION) {
    return "Windows Terminal";
  }
  if (env.KITTY_WINDOW_ID) {
    return "kitty";
  }
  if (env.ALACRITTY_SOCKET || env.ALACRITTY_WINDOW_ID) {
    return "Alacritty";
  }
  const term = env.TERM ?? "";
  if (term.includes("kitty")) {
    return "kitty";
  }
  if (term.includes("alacritty")) {
    return "Alacritty";
  }
  return "unknown";
}
function nodeMajor(version2) {
  const match = /^v?(\d+)\./.exec(version2);
  return match ? Number(match[1]) : -1;
}
function bunBelowRecommended(version2) {
  const match = /^(\d+)\.(\d+)\./.exec(version2);
  if (!match) return false;
  const [major, minor] = [Number(match[1]), Number(match[2])];
  return major < 1 || major === 1 && minor < 4;
}
function resolveConfig(deps) {
  for (const candidate of deps.configPaths) {
    const raw = deps.readFile(candidate);
    if (raw !== null) {
      return { path: candidate, value: parseConfig(raw) };
    }
  }
  return { path: null, value: defaultConfig() };
}
function homeConfigPath(deps) {
  if (deps.userConfigPath !== "") {
    return deps.userConfigPath;
  }
  return deps.homedir === "" ? "/.config/agy-hud/config.json" : `${deps.homedir}/.config/agy-hud/config.json`;
}
function commandPointsAtAgyHud(command, platform) {
  return (platform === "win32" ? command.toLowerCase() : command).includes("agy-hud");
}
function readStatusline(deps) {
  const empty = { command: null, enabled: true, wired: false, padding: null, stackWithDefault: false };
  const sep = separator(deps.platform);
  const raw = deps.readFile([deps.homedir, ".gemini", "antigravity-cli", "settings.json"].join(sep));
  if (raw === null) {
    return empty;
  }
  let parsed;
  try {
    parsed = JSON.parse(stripBom(raw));
  } catch {
    return empty;
  }
  const statusLine = parsed?.statusLine;
  if (statusLine === null || typeof statusLine !== "object" || Array.isArray(statusLine)) {
    return empty;
  }
  const entry = statusLine;
  const enabled = entry.enabled !== false;
  const padding = typeof entry.padding === "number" && Number.isInteger(entry.padding) && entry.padding >= 0 ? entry.padding : null;
  const stackWithDefault = entry.stack_with_default === true;
  const command = typeof entry.command === "string" && entry.command !== "" ? entry.command : null;
  if (command === null) {
    return { command: null, enabled, wired: false, padding, stackWithDefault };
  }
  return { command, enabled, wired: enabled && commandPointsAtAgyHud(command, deps.platform), padding, stackWithDefault };
}
function scanNerdFont(deps) {
  if (deps.platform === "linux") {
    const output = deps.fcList ? deps.fcList() : null;
    if (output === null) {
      return ["unknown", []];
    }
    const matches2 = output.split("\n").filter((line) => nerdFontPattern.test(line)).slice(0, 5).map(clip);
    return [matches2.length > 0 ? "found" : "not-found", matches2];
  }
  const matches = [];
  for (const dir of fontDirs(deps)) {
    for (const entry of deps.listDir(dir)) {
      if (nerdFontPattern.test(entry) && !matches.includes(entry)) {
        matches.push(clip(entry));
      }
    }
  }
  return [matches.length > 0 ? "found" : "not-found", matches.slice(0, 5)];
}
function clip(name) {
  const trimmed = name.trim();
  return trimmed.length > 30 ? trimmed.slice(0, 29) + "\u2026" : trimmed;
}
function fontDirs(deps) {
  if (deps.platform === "win32") {
    const windir = deps.env.WINDIR || "C:\\Windows";
    const localAppData = deps.env.LOCALAPPDATA || `${deps.homedir}\\AppData\\Local`;
    return [`${windir}\\Fonts`, `${localAppData}\\Microsoft\\Windows\\Fonts`];
  }
  return [`${deps.homedir}/Library/Fonts`, "/Library/Fonts", "/System/Library/Fonts"];
}
function fontSettingHint(terminal) {
  switch (terminal) {
    case "iTerm.app":
      return "iTerm2 -> Settings -> Profiles -> Text -> Font";
    case "Apple_Terminal":
      return "Terminal -> Settings -> Profiles -> Text -> Font";
    case "vscode":
      return "VS Code setting terminal.integrated.fontFamily";
    case "ghostty":
      return "font-family in ~/.config/ghostty/config";
    case "WezTerm":
      return "wezterm.font in ~/.wezterm.lua";
    case "Alacritty":
      return "font.normal.family in ~/.config/alacritty/alacritty.toml";
    case "kitty":
      return "font_family in ~/.config/kitty/kitty.conf";
    case "Hyper":
      return "config.fontFamily in ~/.hyper.js";
    case "tabby":
      return "Tabby -> Settings -> Appearance -> Font";
    case "Windows Terminal":
      return "Windows Terminal -> Settings -> Profiles -> Defaults -> Appearance -> Font face";
    default:
      return "your terminal's font setting (profile or config file)";
  }
}
function abbreviate(text, homedir, platform) {
  if (platform === "win32") {
    return abbreviateWindows(text, homedir);
  }
  if (homedir === "" || homedir === "/") {
    return text;
  }
  const prefix = (homedir.endsWith("/") ? homedir.slice(0, -1) : homedir) + "/";
  return text.split(prefix).join("~/");
}
function abbreviateWindows(text, homedir) {
  const unc = /^[\\/]{2}/.test(homedir);
  const parts = homedir.split(/[\\/]+/).filter((part) => part !== "");
  if (parts.length < (unc ? 3 : 2)) {
    return text;
  }
  const pattern = (unc ? "[\\\\/]{2}" : "") + parts.map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("[\\\\/]");
  return text.replace(new RegExp(`${pattern}([\\\\/])`, "gi"), (_, sep) => `~${sep}`);
}
function separator(platform) {
  return platform === "win32" ? "\\" : "/";
}
function hookName(platform) {
  return platform === "win32" ? "status-line.cmd" : "status-line.sh";
}
function formatDoctorReport(report) {
  const lines = [];
  const row = (label, value) => lines.push(`  ${label.padEnd(12)}${value}`);
  const rows = (label, values) => {
    row(label, values[0]);
    for (const extra of values.slice(1)) lines.push(" ".repeat(14) + extra);
  };
  const short = (filePath) => abbreviate(filePath, report.homedir, report.platform);
  const sep = separator(report.platform);
  const windows = report.platform === "win32";
  lines.push("agy-hud doctor");
  lines.push("");
  row("plugin", report.version);
  if (report.bunVersion) {
    row("bun", `${report.bunVersion}${bunBelowRecommended(report.bunVersion) ? "   1.4+ recommended" : ""}`);
  } else {
    row("node", `${report.nodeVersion}${report.nodeOk ? "" : "   too old, 18+ required"}`);
  }
  rows("statusline", statuslineLines(report, short, sep));
  rows("installed", installedLines(report, short));
  rows("config", [
    report.configPath ? `${short(report.configPath)} (show_icons: ${report.showIcons})` : `none found, using defaults (show_icons: ${report.showIcons})`,
    // Still the file in effect, so option A below keeps naming it; this is about the next upgrade.
    ...report.configInPluginDir ? [
      "inside the plugin directory, which `agy plugin install` replaces on",
      "Antigravity CLI 1.1.28+, deleting this file. To keep your settings,",
      `move it to ${short(report.userConfigPath)}`
    ] : []
  ]);
  row("terminal", report.terminal);
  row("session", report.remoteSession ? "remote (SSH)" : "local");
  rows("nerd font", nerdFontLines(report));
  lines.push("");
  lines.push("Icon probe. Each label below must be preceded by its own distinct glyph:");
  lines.push("");
  lines.push(`  ${iconProbe.map((icon) => `${icon.glyph} ${icon.label}`).join("    ")}`);
  lines.push("");
  lines.push("A box, [?], or blank in front of any label means the terminal font has no Nerd Font");
  lines.push("glyph for it. The HUD is working; the font cannot draw it. Two ways forward:");
  lines.push("");
  lines.push("  A. Turn icons off. Instant, always works, no font needed:");
  if (report.configPath) {
    lines.push(`       This install already has a config file, and it is the one that wins:`);
    lines.push(`         ${short(report.configPath)}`);
    lines.push('       Set "show_icons": false in it. Edit that file, do not create another one:');
    lines.push("       a config next to the bundle outranks the one under ~/.config, so a new file");
    lines.push("       there would be shadowed and nothing would change.");
  } else if (windows) {
    lines.push(`       New-Item -ItemType Directory -Force -Path "${short(dirname(report.suggestedConfigPath, report.platform))}" | Out-Null`);
    lines.push(`       Set-Content -Encoding ascii -Path "${short(report.suggestedConfigPath)}" -Value '{"show_icons": false}'`);
  } else {
    lines.push(`       mkdir -p ${short(dirname(report.suggestedConfigPath, report.platform))}`);
    lines.push(`       echo '{"show_icons": false}' > ${short(report.suggestedConfigPath)}`);
  }
  lines.push("");
  lines.push("  B. Keep icons. This takes two steps, and the second is the one that matters:");
  lines.push(windows ? "       1. Install a Nerd Font, e.g. Hack Nerd Font from https://www.nerdfonts.com" : "       1. Install a Nerd Font, e.g. brew install --cask font-hack-nerd-font");
  lines.push(`       2. Point the terminal at it: ${fontSettingHint(report.terminal)}`);
  lines.push("     Step 1 alone changes nothing on screen.");
  if (report.remoteSession) {
    lines.push("");
    lines.push("  This is an SSH session. Glyphs are drawn by the terminal on your local machine, so");
    lines.push("  a font installed on this host cannot change anything. Do both steps of option B on");
    lines.push("  the local machine, or take option A here.");
  }
  return lines.join("\n") + "\n";
}
function statuslineLines(report, short, sep) {
  if (report.statuslineCommand) {
    const displayed = short(report.statuslineCommand);
    const pointsAtAgyHud = commandPointsAtAgyHud(report.statuslineCommand, report.platform);
    if (!report.statuslineEnabled) {
      if (pointsAtAgyHud) {
        return [
          displayed,
          "disabled in settings (statusLine.enabled is false) \u2014 run /statusline enable in the CLI"
        ];
      }
      return [`${displayed}   not pointing at agy-hud (disabled)`];
    }
    const out = [`${displayed}${report.statuslineWired ? "" : "   not pointing at agy-hud"}`];
    if (report.statuslinePadding !== null && report.statuslinePadding > 0) {
      out.push(`padding: ${report.statuslinePadding}`);
    }
    if (report.statuslineStackWithDefault && report.statuslineWired) {
      out.push("stack_with_default is true (stacks default status line above agy-hud)");
    }
    return out;
  }
  const state2 = report.statuslineEnabled ? "not configured" : "disabled in settings";
  return [`${state2} \u2014 run ${statuslineSetupCommand(report, "<plugin-root>", sep)} in the CLI`];
}
function statuslineSetupCommand(report, root, sep) {
  if (report.bunVersion) {
    const quote = report.platform === "win32" ? "" : '"';
    return `/statusline ${quote}<path-to-bun>${quote} --config=${quote}${root}${sep}bunfig.toml${quote} ${quote}${root}${sep}dist${sep}agy-hud.js${quote} statusline`;
  }
  return `/statusline ${root}${sep}hooks${sep}${hookName(report.platform)}`;
}
function installedLines(report, short) {
  if (report.installedPluginStatus === "unknown" || report.installedPlugin === null) {
    return report.installedPluginStatus === "not-installed" ? ["not installed as an Antigravity plugin"] : ["unknown: `agy plugin list --json` (CLI 1.3.4+) gave no usable agy-hud entry"];
  }
  const plugin = report.installedPlugin;
  const out = [`${plugin.version || "?"}, ${plugin.enabled ? "enabled" : "disabled"} \u2014 ${short(plugin.path)}`];
  if (report.statuslineRunsInstalled === false) {
    out.push("the status line runs a different copy, so upgrades installed with");
    out.push("`agy plugin install` will not reach it. Rewire it in the CLI:");
    const sep = separator(report.platform);
    const root = plugin.path.replace(report.platform === "win32" ? /[\\/]$/ : /\/$/, "");
    out.push(statuslineSetupCommand(report, report.bunVersion ? "<installed-plugin-path>" : short(root), sep));
  }
  return out;
}
function dirname(filePath, platform) {
  const cut = platform === "win32" ? Math.max(filePath.lastIndexOf("/"), filePath.lastIndexOf("\\")) : filePath.lastIndexOf("/");
  if (cut < 0) {
    return filePath;
  }
  return cut === 0 ? "/" : filePath.slice(0, cut);
}
function nerdFontLines(report) {
  const out = [];
  switch (report.nerdFont) {
    case "found":
      out.push(`found ${report.nerdFontMatches.slice(0, 2).join(", ")}`);
      out.push("(heuristic: an installed font is not necessarily the one your terminal uses)");
      break;
    case "not-found":
      out.push("none found in the system font directories \u2014 not a verdict:");
      out.push("Ghostty, WezTerm and kitty ship their own glyph fallback, so read");
      out.push("the probe below before installing anything");
      break;
    default:
      out.push("could not scan (fc-list unavailable)");
      break;
  }
  if (report.remoteSession && report.nerdFont !== "unknown") {
    out.push("scanned on this host, which is not the one drawing the glyphs");
  }
  return out;
}

// src/main.ts
var version = "0.1.21";
var sameFrameRefreshBudgetMs = 2e3;
var stdinTimeoutMs = 1e3;
var consumedQuotaRefreshMs = 15 * 1e3;
var untouchedQuotaRefreshMs = 30 * 1e3;
var maxTrackedSessions = 16;
var staleCacheTmpMs = 5 * 60 * 1e3;
var staleActivityIndexMs = 14 * 24 * 60 * 60 * 1e3;
function renderStatusline(input, cfg = defaultConfig(), cache = null, tokenMetrics = null, summaryDeps = {}) {
  if (input.trim() === "") {
    return "agy-hud";
  }
  let payload;
  try {
    payload = JSON.parse(input);
  } catch {
    return "agy-hud";
  }
  let branch2 = "";
  if (cfg.showGitBranch) {
    branch2 = gitBranchFromPayload(payload);
    if (branch2 === "") {
      branch2 = sanitizedBranch(payload.vcs?.branch ?? "");
    }
    if (branch2 === "" && shouldUseProcessCWD(payload.cwd ?? "")) {
      branch2 = branch(".");
    }
    if (branch2 === "") {
      branch2 = sanitizedBranch(process.env.AGY_HUD_GIT_BRANCH ?? "");
    }
  }
  let resolvedTitle;
  if (cfg.showTitle) {
    const envTitle = sanitizeTitleText(summaryDeps.envTitle ?? process.env.AGY_HUD_TITLE ?? "");
    let customTitle = "";
    if (envTitle === "" && typeof payload.conversation_id === "string") {
      try {
        customTitle = getCustomTitle(payload.conversation_id, summaryDeps.titlesDir ?? titlesDir());
      } catch {
      }
    }
    const needsFirstPrompt = envTitle === "" && customTitle === "" && cfg.titleSource !== "title" && (cfg.titleSource !== "auto" || sanitizeTitleText(payload.conversation_title) === "");
    const firstPrompt = needsFirstPrompt ? readFirstUserPrompt(payload.conversation_id, {
      homedir: summaryDeps.homedir,
      brainDir: summaryDeps.brainDir
    }) : "";
    resolvedTitle = resolveTitle({
      conversationTitle: payload.conversation_title,
      firstPrompt,
      customTitle,
      envTitle,
      source: cfg.titleSource
    });
  }
  let workspaceEnv = null;
  if (cfg.showEnv || cfg.showMcps) {
    try {
      const cwd = payload.cwd || payload.workspace?.current_dir || payload.workspace?.project_dir || "";
      workspaceEnv = collectWorkspaceEnv({
        cwd: cwd || void 0,
        homedir: summaryDeps.homedir
      });
    } catch {
      workspaceEnv = null;
    }
  }
  let activity = null;
  if (cfg.showTools || cfg.showSkills || cfg.showMcps || cfg.showTodos || cfg.showAgents) {
    try {
      const runningSubagentNames = Array.isArray(payload.subagents) ? payload.subagents.filter((s) => {
        if (!s || typeof s.status !== "string") return false;
        const st = s.status.trim().toLowerCase();
        return st === "running" || st === "working" || st === "thinking" || st === "tool_use" || st === "in_progress" || st === "waiting_for_dependents";
      }).flatMap((s) => {
        const out = [];
        const role = typeof s.role === "string" ? sanitizeTitleText(s.role) : "";
        const name = typeof s.name === "string" ? sanitizeTitleText(s.name) : "";
        const extracted = name ? extractSubagentDisplayName(name) : "";
        if (extracted) out.push(extracted);
        if (role) out.push(role);
        if (name) out.push(name);
        return out;
      }).filter(Boolean) : [];
      activity = collectActivity(payload.conversation_id, {
        homedir: summaryDeps.homedir,
        brainDir: summaryDeps.brainDir,
        agentState: payload.agent_state,
        knownMcpServers: workspaceEnv?.mcpNames,
        toolsScope: cfg.toolsScope,
        runningSubagentNames
      });
    } catch {
      activity = null;
    }
  }
  try {
    return render(payload, {
      config: cfg,
      quota: cache,
      tokenMetrics,
      workspaceEnv,
      activity,
      gitBranch: branch2,
      resolvedTitle
    });
  } catch {
    return "agy-hud";
  }
}
function configPaths() {
  const paths = [];
  const explicit = process.env.AGY_HUD_CONFIG;
  if (explicit) {
    paths.push(explicit);
  }
  paths.push(...pluginConfigPaths());
  const xdg = process.env.XDG_CONFIG_HOME;
  if (xdg) {
    paths.push(import_node_path9.default.join(xdg, "agy-hud", "config.json"));
  }
  const home = import_node_os6.default.homedir();
  if (home) {
    paths.push(import_node_path9.default.join(home, ".config", "agy-hud", "config.json"));
  }
  return paths;
}
function pluginConfigPaths() {
  const dir = import_node_path9.default.dirname(__filename);
  return [import_node_path9.default.join(dir, "config.json"), import_node_path9.default.join(dir, "..", "config.json")];
}
function userConfigPath() {
  const xdg = process.env.XDG_CONFIG_HOME;
  if (xdg) {
    return import_node_path9.default.join(xdg, "agy-hud", "config.json");
  }
  const home = import_node_os6.default.homedir();
  if (home) {
    return import_node_path9.default.join(home, ".config", "agy-hud", "config.json");
  }
  return "";
}
function quotaCacheWritePath() {
  const explicit = process.env.AGY_HUD_QUOTA_CACHE;
  if (explicit) {
    return explicit;
  }
  const xdg = process.env.XDG_CACHE_HOME;
  if (xdg && import_node_path9.default.isAbsolute(xdg)) {
    return import_node_path9.default.join(xdg, "agy-hud", "quota_cache.json");
  }
  const home = import_node_os6.default.homedir();
  if (!home) {
    return "";
  }
  return import_node_path9.default.join(home, ".cache", "agy-hud", "quota_cache.json");
}
function legacyQuotaCachePath() {
  const home = import_node_os6.default.homedir();
  if (!home) {
    return "";
  }
  return import_node_path9.default.join(home, ".gemini", "antigravity-cli", "scratch", "agy-hud", "quota_cache.json");
}
function quotaCacheReadCandidates() {
  if (process.env.AGY_HUD_QUOTA_CACHE) {
    return [quotaCacheWritePath()];
  }
  const candidates = [quotaCacheWritePath(), legacyQuotaCachePath()];
  return candidates.filter((candidate, index) => candidate !== "" && candidates.indexOf(candidate) === index);
}
function loadQuotaFromCandidates(candidates) {
  let primaryUnloadable = false;
  for (let index = 0; index < candidates.length; index += 1) {
    const candidate = candidates[index];
    const [cache, ok] = load(candidate);
    if (ok) {
      return [cache, true, primaryUnloadable];
    }
    if (index === 0 && import_node_fs10.default.existsSync(candidate)) {
      primaryUnloadable = true;
    }
  }
  return [null, false, primaryUnloadable];
}
function gitBranchFromPayload(payload) {
  const paths = [
    payload.workspace?.current_dir ?? "",
    payload.cwd ?? "",
    payload.vcs?.root ?? "",
    payload.workspace?.project_dir ?? ""
  ];
  for (const candidate of paths) {
    if (!validGitCandidatePath(candidate)) {
      continue;
    }
    const found = branch(candidate);
    if (found !== "") {
      return found;
    }
  }
  return "";
}
function shouldUseProcessCWD(payloadCWD) {
  let currentCWD;
  try {
    currentCWD = process.cwd();
  } catch {
    return false;
  }
  if (payloadCWD.trim() === "") {
    return true;
  }
  return import_node_path9.default.basename(currentCWD) === import_node_path9.default.basename(payloadCWD);
}
function validGitCandidatePath(candidate) {
  const trimmed = candidate.trim();
  if (trimmed === "") {
    return false;
  }
  try {
    return import_node_fs10.default.statSync(trimmed).isDirectory();
  } catch {
    return false;
  }
}
function sanitizedBranch(raw) {
  raw = raw.trim();
  if (raw === "" || raw.length > 80) {
    return "";
  }
  for (const char of raw) {
    const ok = char >= "a" && char <= "z" || char >= "A" && char <= "Z" || char >= "0" && char <= "9" || char === "/" || char === "-" || char === "_" || char === ".";
    if (!ok) {
      return "";
    }
  }
  return raw;
}
function usage(write) {
  write("usage: agy-hud [statusline|quota refresh|title <set|get|clear|list>|doctor [--json]|version]\n");
}
function fcList() {
  try {
    return (0, import_node_child_process3.execFileSync)("fc-list", [":", "family"], {
      encoding: "utf8",
      timeout: 3e3,
      maxBuffer: 8 * 1024 * 1024,
      stdio: ["ignore", "pipe", "ignore"]
    });
  } catch {
    return null;
  }
}
function agyPluginList() {
  try {
    return (0, import_node_child_process3.execFileSync)("agy", ["plugin", "list", "--json"], {
      cwd: import_node_os6.default.tmpdir(),
      windowsHide: true,
      encoding: "utf8",
      timeout: 5e3,
      maxBuffer: 8 * 1024 * 1024,
      stdio: ["ignore", "pipe", "ignore"]
    });
  } catch {
    return null;
  }
}
function doctorDepsFromEnv() {
  return {
    version,
    nodeVersion: process.version,
    bunVersion: process.versions.bun,
    platform: process.platform,
    env: process.env,
    homedir: import_node_os6.default.homedir(),
    configPaths: configPaths(),
    userConfigPath: userConfigPath(),
    pluginConfigPaths: pluginConfigPaths(),
    readFile: (filePath) => {
      try {
        return import_node_fs10.default.readFileSync(filePath, "utf8");
      } catch {
        return null;
      }
    },
    listDir: (dirPath) => {
      try {
        return import_node_fs10.default.readdirSync(dirPath);
      } catch {
        return [];
      }
    },
    fcList,
    pluginList: agyPluginList
  };
}
async function runCli(args, deps = {}) {
  const stdout = deps.stdout ?? ((chunk) => {
    process.stdout.write(chunk);
  });
  const stderr = deps.stderr ?? ((chunk) => {
    process.stderr.write(chunk);
  });
  const command = args[0] ?? "statusline";
  if (command === "version" || command === "--version" || command === "-v") {
    stdout(`${version}
`);
    return 0;
  }
  if (command === "statusline") {
    if (process.env.AGY_HUD_NESTED === "1") {
      await readStdin(deps.stdin ?? process.stdin, deps.stdinTimeoutMs ?? stdinTimeoutMs);
      return 0;
    }
    const cfg = loadFromPaths(configPaths());
    const raw = await readStdin(deps.stdin ?? process.stdin, deps.stdinTimeoutMs ?? stdinTimeoutMs);
    const payload = parsePayload(raw);
    const cachePath = quotaCacheWritePath();
    const [cache, ok, primaryUnloadable] = loadQuotaFromCandidates(quotaCacheReadCandidates());
    const cliVersion = safeCliVersion(payload?.version);
    const probeRejected = authRejectedFor(cachePath, cliVersion);
    const budgetMs = deps.sameFrameRefreshBudgetMs ?? sameFrameRefreshBudgetMs;
    const [displayCache, refreshed] = await refreshQuotaBeforeRenderIfNeeded(
      cachePath,
      ok ? cache : null,
      payload,
      deps.refreshQuota ?? ((cachePath2, signal) => refreshQuota(cachePath2, void 0, signal, budgetMs)),
      cliVersion,
      probeRejected,
      budgetMs
    );
    triggerBackgroundRefreshIfNeeded(cachePath, displayCache, payload, primaryUnloadable && !refreshed, cliVersion, probeRejected);
    let tokenMetrics = null;
    if (cfg.showTokens || cfg.showTokenSpeed || cfg.showCacheHit) {
      try {
        tokenMetrics = collectTokenMetrics(payload, {
          includeCounts: cfg.showTokens || cfg.showCacheHit,
          includeSpeed: cfg.showTokenSpeed,
          latestOnly: !cfg.showTokens,
          homedir: deps.tokenMetricsHomedir,
          conversationsDir: deps.tokenMetricsConversationsDir,
          loadSqlite: deps.loadSqlite
        });
      } catch {
        tokenMetrics = null;
      }
    }
    stdout(`${renderStatusline(raw, cfg, displayCache, tokenMetrics, {
      titlesDir: deps.titlesDir,
      brainDir: deps.summaryBrainDir,
      homedir: deps.summaryHomedir
    })}
`);
    return 0;
  }
  if (command === "title" || command === "summary") {
    return runTitleCommand(args.slice(1), stdout, stderr, deps.titlesDir ?? titlesDir());
  }
  if (command === "quota") {
    if (args[1] === "refresh") {
      const cachePath = quotaCacheWritePath();
      const lockPath = cachePath + ".lock";
      const flags = refreshFlags(args.slice(2));
      const cliVersion = flags.cliVersion;
      try {
        let result = null;
        if (!authRejectedFor(cachePath, cliVersion)) {
          result = await (deps.refreshQuota ?? refreshQuota)(cachePath);
          recordAuthRejection(cachePath, result, cliVersion);
        }
        const usageNeeded = result === null || !result.ok && result.authRejected === true;
        if (usageNeeded && (!flags.background || cliVersion !== "")) {
          const skip = flags.background ? usageSkipReason(cachePath, lockPath, flags.lockToken, /* @__PURE__ */ new Date()) : null;
          if (skip !== null) {
            result = skip;
          } else {
            const startedAt = /* @__PURE__ */ new Date();
            const outcome = await (deps.usageQuota ?? (() => queryUsage()))();
            result = outcome.ok ? saveUsageCache(cachePath, outcome.quota, startedAt) : { ok: false, message: outcome.message };
            recordUsageOutcome(cachePath, cliVersion, result.ok);
          }
        }
        result ??= { ok: false, message: "No quota source was tried." };
        stderr(`[quota_probe] ${result.message}
`);
        if (result.ok && result.summary) {
          stdout(`${result.summary}
`);
        }
        return result.ok ? 0 : 2;
      } catch (error) {
        stderr(`[quota_probe] ${error instanceof Error ? error.message : String(error)}
`);
        return 2;
      } finally {
        try {
          if (flags.lockToken !== "" && import_node_fs10.default.readFileSync(lockPath, "utf8") === flags.lockToken) {
            import_node_fs10.default.unlinkSync(lockPath);
          }
        } catch {
        }
        const brainDir = deps.summaryBrainDir ?? import_node_path9.default.join(deps.summaryHomedir ?? import_node_os6.default.homedir(), ".gemini", "antigravity-cli", "brain");
        sweepStaleCacheArtifacts(cachePath, brainDir);
      }
    }
    usage(stderr);
    return 2;
  }
  if (command === "doctor") {
    const rest = args.slice(1);
    const json = rest.length === 1 && rest[0] === "--json";
    if (rest.length > 0 && !json) {
      usage(stderr);
      return 2;
    }
    const report = collectDoctorReport({ ...doctorDepsFromEnv(), ...deps.doctorDeps });
    stdout(json ? `${JSON.stringify(report, null, 2)}
` : formatDoctorReport(report));
    return 0;
  }
  if (command === "help" || command === "--help" || command === "-h") {
    usage(stderr);
    return 0;
  }
  usage(stderr);
  return 2;
}
function titleUsage(write) {
  write(
    "usage: agy-hud title set [--id <conversation_id>] <text>\n       agy-hud title get [--id <conversation_id>]\n       agy-hud title clear [--id <conversation_id>]\n       agy-hud title list\n"
  );
}
function parseTitleFlags(args) {
  let id;
  const rest = [];
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--") {
      rest.push(...args.slice(i + 1));
      break;
    }
    if (arg === "--id") {
      const next = args[i + 1];
      if (!next || next.startsWith("-")) return { rest, error: "Missing value for --id." };
      id = next;
      i += 1;
      continue;
    }
    if (arg.startsWith("--id=")) {
      const value = arg.slice("--id=".length);
      if (!value || value.startsWith("-")) return { rest, error: "Missing value for --id." };
      id = value;
      continue;
    }
    rest.push(arg);
  }
  return { id, rest };
}
function resolveTargetConversationId(explicitId) {
  return explicitId ?? process.env.ANTIGRAVITY_CONVERSATION_ID ?? "";
}
function runTitleCommand(args, stdout, stderr, dir) {
  const sub = args[0];
  if (!sub || sub === "help" || sub === "--help" || sub === "-h") {
    titleUsage(stderr);
    return sub ? 0 : 2;
  }
  try {
    return runTitleSubcommand(sub, args.slice(1), stdout, stderr, dir);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    stderr(`${sanitizeTitleText(message)}
`);
    return 2;
  }
}
function runTitleSubcommand(sub, args, stdout, stderr, dir) {
  const parsed = parseTitleFlags(args);
  const text = parsed.rest.join(" ").trim();
  const wellFormed = sub === "list" ? args.length === 0 : sub === "set" ? text !== "" : (sub === "get" || sub === "clear") && parsed.rest.length === 0;
  if (parsed.error || !wellFormed) {
    if (parsed.error) stderr(`${parsed.error}
`);
    titleUsage(stderr);
    return 2;
  }
  if (sub === "list") {
    const { titles, errors } = listCustomTitles(dir);
    for (const [id, title2] of titles) {
      stdout(`${id}	${title2}
`);
    }
    for (const [id, error] of errors) {
      const message = error instanceof Error ? error.message : String(error);
      stderr(`${sanitizeTitleText(`${id}: ${message}`)}
`);
    }
    return errors.length === 0 ? 0 : 2;
  }
  const conversationId = resolveTargetConversationId(parsed.id);
  if (conversationId === "") {
    stderr("No conversation given: pass --id <conversation_id> (see `agy conversations list`), or have the agent run this command in the conversation.\n");
    return 2;
  }
  if (sub === "get") {
    const current = getCustomTitle(conversationId, dir);
    if (current === "") {
      return 1;
    }
    stdout(`${current}
`);
    return 0;
  }
  if (sub === "clear") {
    const removed = clearCustomTitle(conversationId, dir);
    stdout(removed ? `Cleared custom summary for ${conversationId}.
` : `No custom summary set for ${conversationId}.
`);
    return 0;
  }
  stdout(`${conversationId}	${setCustomTitle(conversationId, text, dir)}
`);
  return 0;
}
function readStdin(stdin, timeoutMs) {
  return new Promise((resolve) => {
    let raw = "";
    let settled = false;
    const finish = () => {
      if (settled) {
        return;
      }
      settled = true;
      clearTimeout(timer);
      stdin.removeListener("data", onData);
      stdin.removeListener("end", finish);
      stdin.removeListener("error", finish);
      stdin.on("error", () => {
      });
      stdin.pause();
      stdin.destroy?.();
      resolve(raw);
    };
    const onData = (chunk) => {
      raw += chunk;
      if (isCompleteJsonObject(raw)) {
        finish();
      }
    };
    const timer = setTimeout(finish, timeoutMs);
    stdin.setEncoding("utf8");
    stdin.on("data", onData);
    stdin.on("end", finish);
    stdin.on("error", finish);
  });
}
function isCompleteJsonObject(raw) {
  const text = raw.trim();
  if (!text.startsWith("{") || !text.endsWith("}")) {
    return false;
  }
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
}
async function refreshQuotaBeforeRenderIfNeeded(cachePath, cache, payload, refresh, cliVersion, probeRejected, budgetMs) {
  if (probeRejected || !shouldRefreshBeforeRender(cachePath, payload, /* @__PURE__ */ new Date())) {
    return [cache, false];
  }
  const controller = new AbortController();
  let timer;
  try {
    const deadline = new Promise((resolve) => {
      timer = setTimeout(() => {
        resolve(null);
        controller.abort();
      }, budgetMs);
    });
    const result = await Promise.race([refresh(cachePath, controller.signal), deadline]);
    if (result === null || controller.signal.aborted) {
      return [cache, false];
    }
    recordAuthRejection(cachePath, result, cliVersion);
    if (!result.ok) {
      return [cache, false];
    }
    const [freshCache, ok] = load(cachePath);
    if (!ok) {
      return [cache, false];
    }
    saveStatuslineRefreshState(
      refreshStatePath(cachePath),
      mergeStatuslineRefreshState(null, payload, true, /* @__PURE__ */ new Date())
    );
    return [freshCache, true];
  } catch {
    return [cache, false];
  } finally {
    clearTimeout(timer);
  }
}
function shouldRefreshBeforeRender(cachePath, payload, now) {
  if (cachePath === "" || !payload) {
    return false;
  }
  const prevState = loadRefreshStateWithFallback(quotaCacheReadCandidates());
  const prevSession = resolvePrevSessionState(prevState, safeString(payload.conversation_id));
  const prevAgentState = prevSession.agentState;
  const agentState = normalizeAgentState(payload.agent_state);
  if (agentState !== "idle" || prevAgentState === "" || prevAgentState === "idle") {
    return false;
  }
  if (prevSession.lastActivityAt) {
    const last = new Date(prevSession.lastActivityAt);
    if (!Number.isNaN(last.getTime()) && now.getTime() - last.getTime() < 5 * 1e3) {
      return false;
    }
  }
  return true;
}
function sweepStaleTempFiles(dirPath, nowMs) {
  try {
    const cutoff = nowMs - staleCacheTmpMs;
    for (const entry of import_node_fs10.default.readdirSync(dirPath)) {
      if (!entry.endsWith(".tmp")) continue;
      const fullPath = import_node_path9.default.join(dirPath, entry);
      try {
        if (import_node_fs10.default.statSync(fullPath).mtimeMs < cutoff) {
          import_node_fs10.default.unlinkSync(fullPath);
        }
      } catch {
      }
    }
  } catch {
  }
}
function sweepStaleCacheArtifacts(cachePath, brainDir, nowMs = Date.now()) {
  if (cachePath === "") return;
  const cacheDir = import_node_path9.default.dirname(cachePath);
  sweepStaleTempFiles(cacheDir, nowMs);
  const indexDir = import_node_path9.default.join(cacheDir, "activity-index");
  sweepStaleTempFiles(indexDir, nowMs);
  try {
    const brainExists = brainDir !== "" && import_node_fs10.default.existsSync(brainDir);
    const expireCutoff = nowMs - staleActivityIndexMs;
    const orphanGraceCutoff = nowMs - staleCacheTmpMs;
    for (const entry of import_node_fs10.default.readdirSync(indexDir)) {
      if (!entry.endsWith(".json")) continue;
      const fullPath = import_node_path9.default.join(indexDir, entry);
      try {
        const stat = import_node_fs10.default.statSync(fullPath);
        if (stat.mtimeMs < expireCutoff) {
          import_node_fs10.default.unlinkSync(fullPath);
          continue;
        }
        if (brainExists && stat.mtimeMs < orphanGraceCutoff) {
          const convId = entry.slice(0, -".json".length);
          if (safeConversationId.test(convId)) {
            const transcriptPath = import_node_path9.default.join(brainDir, convId, ".system_generated", "logs", "transcript.jsonl");
            if (!import_node_fs10.default.existsSync(transcriptPath)) {
              import_node_fs10.default.unlinkSync(fullPath);
            }
          }
        }
      } catch {
      }
    }
  } catch {
  }
}
function writeFileAtomic(filePath, data) {
  import_node_fs10.default.mkdirSync(import_node_path9.default.dirname(filePath), { recursive: true, mode: 448 });
  const tmpPath = `${filePath}.${process.pid}.${(0, import_node_crypto2.randomUUID)().slice(0, 8)}.tmp`;
  try {
    import_node_fs10.default.writeFileSync(tmpPath, data, { encoding: "utf8", mode: 384 });
    import_node_fs10.default.chmodSync(tmpPath, 384);
    import_node_fs10.default.renameSync(tmpPath, filePath);
  } catch (error) {
    try {
      import_node_fs10.default.unlinkSync(tmpPath);
    } catch {
    }
    throw error;
  }
}
function resolvePrevSessionState(prevState, conversationId) {
  if (!prevState) {
    return { agentState: "", known: false };
  }
  if (prevState.sessions) {
    if (conversationId !== "" && Object.prototype.hasOwnProperty.call(prevState.sessions, conversationId)) {
      const entry = prevState.sessions[conversationId];
      return {
        agentState: entry.agentState,
        lastActivityAt: entry.lastActivityAt,
        known: true
      };
    }
    if (conversationId === "") {
      return {
        agentState: prevState.agentState,
        lastActivityAt: prevState.lastActivityAt,
        known: prevState.conversationId === ""
      };
    }
    return { agentState: "", known: false };
  }
  return {
    agentState: prevState.agentState,
    lastActivityAt: prevState.lastActivityAt,
    known: conversationId !== "" && prevState.conversationId === conversationId
  };
}
function statuslineRefreshStateUnchanged(prevState, payload, activityRefresh) {
  if (prevState === null || activityRefresh) {
    return false;
  }
  if (!payload) {
    return true;
  }
  const conversationId = safeString(payload.conversation_id);
  const agentState = normalizeAgentState(payload.agent_state);
  if (conversationId !== "") {
    const entry = prevState.sessions && Object.prototype.hasOwnProperty.call(prevState.sessions, conversationId) ? prevState.sessions[conversationId] : void 0;
    if (entry) {
      return entry.agentState === agentState;
    }
    return prevState.conversationId === conversationId && prevState.agentState === agentState;
  }
  return prevState.conversationId === "" && prevState.agentState === agentState;
}
function triggerBackgroundRefreshIfNeeded(cachePath, cache, payload = null, repairRefresh = false, cliVersion = "", probeRejected = false) {
  const now = /* @__PURE__ */ new Date();
  const statePath = refreshStatePath(cachePath);
  const prevState = loadRefreshStateWithFallback(quotaCacheReadCandidates());
  const activityRefresh = shouldTriggerActivityRefresh(cache, payload, prevState, now);
  if (!statePath || !import_node_fs10.default.existsSync(statePath) || !statuslineRefreshStateUnchanged(prevState, payload, activityRefresh)) {
    const nextState = mergeStatuslineRefreshState(prevState, payload, activityRefresh, now);
    saveStatuslineRefreshState(statePath, nextState);
  }
  const lockPath = cachePath + ".lock";
  const lockToken = (0, import_node_crypto2.randomUUID)();
  if (probeRejected) {
    if (usageRefreshDue(cache, payload, prevState, readRejectionMarker(cachePath), now) && takeUsageLock(lockPath, lockToken, now)) {
      spawnQuotaRefresh(cliVersion, lockToken);
    }
    return;
  }
  if (!quotaCacheNeedsRefresh(cache, now) && !activityRefresh && !repairRefresh) {
    return;
  }
  try {
    if (import_node_fs10.default.existsSync(lockPath)) {
      const stat = import_node_fs10.default.statSync(lockPath);
      const minLockMs = activityRefresh ? 5 * 1e3 : 30 * 1e3;
      if (now.getTime() - stat.mtimeMs < minLockMs) {
        return;
      }
    }
    import_node_fs10.default.writeFileSync(lockPath, lockToken, { encoding: "utf8", mode: 384 });
    spawnQuotaRefresh(cliVersion, lockToken);
  } catch {
  }
}
function spawnQuotaRefresh(cliVersion, lockToken) {
  try {
    const runtimeArgs = process.versions.bun ? [`--config=${import_node_path9.default.resolve(__dirname, "../bunfig.toml")}`] : [];
    const args = [
      ...runtimeArgs,
      __filename,
      "quota",
      "refresh",
      ...cliVersion ? ["--cli-version", cliVersion] : [],
      "--background",
      "--lock-token",
      lockToken
    ];
    const child = (0, import_node_child_process3.spawn)(process.argv[0], args, {
      detached: true,
      stdio: "ignore",
      windowsHide: true
    });
    child.unref();
  } catch {
  }
}
var usageActiveFloorMs = 60 * 1e3;
var usageIdleFloorMs = 5 * 60 * 1e3;
var usageLockStaleMs = 120 * 1e3;
function refreshFlags(args) {
  const flags = { cliVersion: "", background: false, lockToken: "" };
  for (let index = 0; index < args.length; index += 1) {
    if (args[index] === "--cli-version") {
      flags.cliVersion = safeCliVersion(args[index + 1]);
      index += 1;
    } else if (args[index] === "--lock-token") {
      const token = args[index + 1] ?? "";
      flags.lockToken = /^[0-9A-Za-z-]{1,64}$/.test(token) ? token : "";
      index += 1;
    } else if (args[index] === "--background") {
      flags.background = true;
    }
  }
  return flags;
}
function usageSkipReason(cachePath, lockPath, lockToken, now) {
  let owner = "";
  try {
    owner = import_node_fs10.default.readFileSync(lockPath, "utf8");
  } catch {
  }
  if (lockToken === "" || owner !== lockToken) {
    return { ok: false, message: "Skipped agy /usage: this refresh does not hold the lock." };
  }
  const retryAt = Date.parse(readRejectionMarker(cachePath)?.usageRetryAt ?? "");
  if (Number.isFinite(retryAt) && retryAt > now.getTime()) {
    return { ok: false, message: "Skipped agy /usage: backing off after a failure." };
  }
  const [cache, ok] = load(cachePath);
  const cacheTime = Date.parse(cache?.timestamp ?? "");
  if (ok && cache?.source === "usage" && Number.isFinite(cacheTime) && now.getTime() - cacheTime < usageActiveFloorMs) {
    return { ok: true, message: "Skipped agy /usage: the cached quota is fresh." };
  }
  return null;
}
function usageRefreshDue(cache, payload, prevState, marker, now) {
  const retryAt = Date.parse(marker?.usageRetryAt ?? "");
  if (Number.isFinite(retryAt) && retryAt > now.getTime()) {
    return false;
  }
  const agentState = normalizeAgentState(payload?.agent_state);
  const prevSession = resolvePrevSessionState(prevState, safeString(payload?.conversation_id));
  const prevAgentState = prevSession.agentState;
  const isActive = (value) => value !== "" && value !== "idle";
  const active = isActive(agentState) || isActive(prevAgentState);
  const cacheTime = Date.parse(cache?.timestamp ?? "");
  const age = Number.isFinite(cacheTime) ? now.getTime() - cacheTime : Infinity;
  return age > (active ? usageActiveFloorMs : usageIdleFloorMs);
}
function takeUsageLock(lockPath, token, now) {
  try {
    import_node_fs10.default.mkdirSync(import_node_path9.default.dirname(lockPath), { recursive: true, mode: 448 });
  } catch {
    return false;
  }
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      import_node_fs10.default.writeFileSync(lockPath, token, { encoding: "utf8", flag: "wx", mode: 384 });
      return true;
    } catch (error) {
      if (error.code !== "EEXIST") {
        return false;
      }
      try {
        if (now.getTime() - import_node_fs10.default.statSync(lockPath).mtimeMs <= usageLockStaleMs) {
          return false;
        }
        const aside = `${lockPath}.stale-${token}`;
        import_node_fs10.default.renameSync(lockPath, aside);
        import_node_fs10.default.rmSync(aside, { force: true });
      } catch (takeoverError) {
        if (takeoverError.code !== "ENOENT") {
          return false;
        }
      }
    }
  }
  return false;
}
function saveUsageCache(cachePath, quota, timestamp = /* @__PURE__ */ new Date()) {
  try {
    const cache = { timestamp: timestamp.toISOString(), source: "usage", models: {}, quota };
    writeFileAtomic(cachePath, `${JSON.stringify(cache, null, 2)}
`);
  } catch (error) {
    return { ok: false, message: `Could not write the quota cache: ${error instanceof Error ? error.message : String(error)}` };
  }
  const summary = Object.entries(quota).map(([key, bucket]) => {
    if (bucket.disabled) return `${key} disabled`;
    if (bucket.remaining_amount !== void 0) return `${key} ${formatQuotaAmount(bucket.remaining_amount)} left`;
    return `${key} ${Math.round((bucket.remaining_fraction ?? 0) * 100)}% left`;
  }).join(", ");
  return { ok: true, message: `Cached quota from agy /usage to ${cachePath}`, cachePath, summary };
}
function quotaCacheNeedsRefresh(cache, now = /* @__PURE__ */ new Date()) {
  if (!cache || !cache.timestamp) {
    return true;
  }
  try {
    const cacheTime = new Date(cache.timestamp);
    if (Number.isNaN(cacheTime.getTime())) {
      return true;
    }
    const interval = cacheLooksUntouched(cache) ? untouchedQuotaRefreshMs : consumedQuotaRefreshMs;
    if (now.getTime() - cacheTime.getTime() > interval) {
      return true;
    }
  } catch {
    return true;
  }
  return false;
}
function parsePayload(input) {
  try {
    return JSON.parse(input);
  } catch {
    return null;
  }
}
function safeCliVersion(raw) {
  return typeof raw === "string" && /^[0-9A-Za-z][0-9A-Za-z.+-]{0,31}$/.test(raw) ? raw : "";
}
function authRejectedPath(cachePath) {
  return cachePath === "" ? "" : `${cachePath}.auth-rejected.json`;
}
var maxTrackedRejectedVersions = 16;
function normalizeRejectedVersions(primary, rawList) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  if (Array.isArray(rawList)) {
    for (const item of rawList) {
      const safe = safeCliVersion(item);
      if (safe !== "" && !seen.has(safe)) {
        seen.add(safe);
        out.push(safe);
      }
    }
  }
  const safePrimary = safeCliVersion(primary);
  if (safePrimary !== "" && !seen.has(safePrimary)) {
    seen.add(safePrimary);
    out.push(safePrimary);
  }
  if (out.length <= 1) {
    return void 0;
  }
  return out.slice(-maxTrackedRejectedVersions);
}
function markerHasVersion(marker, cliVersion) {
  if (!marker || cliVersion === "") {
    return false;
  }
  return marker.cliVersion === cliVersion || (marker.cliVersions?.includes(cliVersion) ?? false);
}
function readRejectionMarker(cachePath) {
  const markerPath = authRejectedPath(cachePath);
  if (markerPath === "") {
    return null;
  }
  try {
    const marker = JSON.parse(import_node_fs10.default.readFileSync(markerPath, "utf8"));
    if (typeof marker.cliVersion !== "string") {
      return null;
    }
    const cliVersions = normalizeRejectedVersions(marker.cliVersion, marker.cliVersions);
    return {
      cliVersion: marker.cliVersion,
      ...cliVersions ? { cliVersions } : {},
      rejectedAt: typeof marker.rejectedAt === "string" ? marker.rejectedAt : "",
      usageFailures: Number.isInteger(marker.usageFailures) && (marker.usageFailures ?? 0) > 0 ? marker.usageFailures : void 0,
      usageRetryAt: typeof marker.usageRetryAt === "string" ? marker.usageRetryAt : void 0
    };
  } catch {
    return null;
  }
}
function writeRejectionMarker(cachePath, marker) {
  const markerPath = authRejectedPath(cachePath);
  writeFileAtomic(markerPath, `${JSON.stringify(marker)}
`);
}
function authRejectedFor(cachePath, cliVersion) {
  return markerHasVersion(readRejectionMarker(cachePath), cliVersion);
}
function recordAuthRejection(cachePath, result, cliVersion) {
  if (authRejectedPath(cachePath) === "") {
    return;
  }
  try {
    if (result.ok) {
      import_node_fs10.default.rmSync(authRejectedPath(cachePath), { force: true });
    } else if (result.authRejected && cliVersion !== "") {
      const prev = readRejectionMarker(cachePath);
      if (markerHasVersion(prev, cliVersion)) {
        return;
      }
      const existing = prev ? prev.cliVersions ?? [prev.cliVersion] : [];
      const cliVersions = normalizeRejectedVersions(cliVersion, [...existing, cliVersion]);
      writeRejectionMarker(cachePath, {
        cliVersion,
        ...cliVersions ? { cliVersions } : {},
        rejectedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    }
  } catch {
  }
}
function recordUsageOutcome(cachePath, cliVersion, ok) {
  const marker = readRejectionMarker(cachePath);
  if (!marker || cliVersion === "" || !markerHasVersion(marker, cliVersion)) {
    return;
  }
  try {
    if (ok) {
      if (marker.usageFailures === void 0 && marker.usageRetryAt === void 0) {
        return;
      }
      writeRejectionMarker(cachePath, {
        cliVersion: marker.cliVersion,
        ...marker.cliVersions ? { cliVersions: marker.cliVersions } : {},
        rejectedAt: marker.rejectedAt
      });
      return;
    }
    const failures = (marker.usageFailures ?? 0) + 1;
    const delayMs = Math.min(60 * 1e3 * 2 ** (failures - 1), 10 * 60 * 1e3);
    writeRejectionMarker(cachePath, { ...marker, usageFailures: failures, usageRetryAt: new Date(Date.now() + delayMs).toISOString() });
  } catch {
  }
}
function refreshStatePath(cachePath) {
  if (cachePath === "") {
    return "";
  }
  return `${cachePath}.statusline.json`;
}
function loadRefreshStateWithFallback(candidates) {
  for (const candidate of candidates) {
    const statePath = refreshStatePath(candidate);
    if (statePath === "") {
      continue;
    }
    if (import_node_fs10.default.existsSync(statePath)) {
      return loadStatuslineRefreshState(statePath);
    }
  }
  return null;
}
function loadStatuslineRefreshState(statePath) {
  if (statePath === "") {
    return null;
  }
  try {
    const raw = import_node_fs10.default.readFileSync(statePath, "utf8");
    const parsed = JSON.parse(raw);
    const sessions = {};
    if (parsed.sessions && typeof parsed.sessions === "object" && !Array.isArray(parsed.sessions)) {
      for (const [id, value] of Object.entries(parsed.sessions)) {
        if (!id || !value || typeof value !== "object" || Array.isArray(value)) continue;
        const rec = value;
        sessions[id] = {
          agentState: typeof rec.agentState === "string" ? rec.agentState : "",
          ...typeof rec.lastActivityAt === "string" ? { lastActivityAt: rec.lastActivityAt } : {},
          ...typeof rec.updatedAt === "string" ? { updatedAt: rec.updatedAt } : {}
        };
      }
    }
    return {
      conversationId: typeof parsed.conversationId === "string" ? parsed.conversationId : "",
      agentState: typeof parsed.agentState === "string" ? parsed.agentState : "",
      lastActivityAt: typeof parsed.lastActivityAt === "string" ? parsed.lastActivityAt : void 0,
      ...Object.keys(sessions).length > 0 ? { sessions } : {}
    };
  } catch {
    return null;
  }
}
function saveStatuslineRefreshState(statePath, state2) {
  if (statePath === "") {
    return;
  }
  try {
    writeFileAtomic(statePath, `${JSON.stringify(state2, null, 2)}
`);
  } catch {
  }
}
function pruneTrackedSessions(sessions) {
  const entries = Object.entries(sessions);
  if (entries.length <= maxTrackedSessions) {
    return sessions;
  }
  entries.sort((a, b) => (Date.parse(b[1].updatedAt ?? "") || 0) - (Date.parse(a[1].updatedAt ?? "") || 0));
  return Object.fromEntries(entries.slice(0, maxTrackedSessions));
}
function mergeStatuslineRefreshState(prevState, payload, activityRefresh, now) {
  const nowIso = now.toISOString();
  const sessions = prevState?.sessions ? { ...prevState.sessions } : {};
  if (prevState?.conversationId && !Object.prototype.hasOwnProperty.call(sessions, prevState.conversationId)) {
    sessions[prevState.conversationId] = {
      agentState: prevState.agentState,
      ...prevState.lastActivityAt ? { lastActivityAt: prevState.lastActivityAt } : {}
    };
  }
  const next = {
    conversationId: prevState?.conversationId ?? "",
    agentState: prevState?.agentState ?? "",
    lastActivityAt: prevState?.lastActivityAt
  };
  if (payload) {
    next.conversationId = safeString(payload.conversation_id);
    next.agentState = normalizeAgentState(payload.agent_state);
  }
  if (activityRefresh) {
    next.lastActivityAt = nowIso;
  }
  if (next.conversationId !== "") {
    const prevEntry = sessions[next.conversationId];
    sessions[next.conversationId] = {
      agentState: next.agentState,
      ...activityRefresh ? { lastActivityAt: nowIso } : prevEntry?.lastActivityAt ? { lastActivityAt: prevEntry.lastActivityAt } : {},
      updatedAt: nowIso
    };
  }
  const pruned = pruneTrackedSessions(sessions);
  if (Object.keys(pruned).length > 0) {
    next.sessions = pruned;
  }
  return next;
}
function shouldTriggerActivityRefresh(cache, payload, prevState, now) {
  if (!payload) {
    return false;
  }
  const conversationId = safeString(payload.conversation_id);
  const agentState = normalizeAgentState(payload.agent_state);
  const prevSession = resolvePrevSessionState(prevState, conversationId);
  const prevAgentState = prevSession.agentState;
  const conversationChanged = conversationId !== "" && !prevSession.known;
  const becameActive = agentState !== "" && agentState !== "idle" && agentState !== prevAgentState;
  const settledAfterActive = agentState === "idle" && prevAgentState !== "" && prevAgentState !== "idle";
  if (settledAfterActive) {
    return true;
  }
  if (!cacheLooksUntouched(cache) && !activeModelQuotaLooksUntouched(cache, payload)) {
    return false;
  }
  if (!conversationChanged && !becameActive && !settledAfterActive) {
    return false;
  }
  const lastActivity = prevSession.lastActivityAt ?? prevState?.lastActivityAt;
  if (lastActivity) {
    const last = new Date(lastActivity);
    if (!Number.isNaN(last.getTime()) && now.getTime() - last.getTime() < 5 * 1e3) {
      return false;
    }
  }
  return true;
}
function activeModelQuotaLooksUntouched(cache, payload) {
  if (!cache) {
    return false;
  }
  const model = payload.model?.display_name || payload.model?.id || "";
  if (model === "") {
    return false;
  }
  const [quota, ok] = matchModel(cache, model);
  if (!ok || quota === null) {
    return true;
  }
  return quota.remainingFraction >= 1;
}
function safeString(raw) {
  return typeof raw === "string" ? raw.trim() : "";
}
function normalizeAgentState(raw) {
  return safeString(raw).toLowerCase();
}
function cacheLooksUntouched(cache) {
  if (!cache || !cache.models) {
    return false;
  }
  const quotas = Object.values(cache.models);
  if (quotas.length === 0) {
    return true;
  }
  for (const quota of quotas) {
    if (quota.remainingFraction < 1) {
      return false;
    }
  }
  return true;
}
if (require.main === module) {
  runCli(process.argv.slice(2)).then((code) => {
    process.exitCode = code;
  });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  configPaths,
  doctorDepsFromEnv,
  pluginConfigPaths,
  quotaCacheNeedsRefresh,
  quotaCacheReadCandidates,
  quotaCacheWritePath,
  renderStatusline,
  runCli,
  sameFrameRefreshBudgetMs,
  stdinTimeoutMs,
  userConfigPath,
  version
});
