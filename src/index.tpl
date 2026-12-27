<!doctype html>
<!--
MIT License

Copyright (c) 2026 BBXNEXUS Academy contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
-->
<html lang="mr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'none'; img-src data:; form-action 'none'; base-uri 'none'; object-src 'none'">
<title>BBXNEXUS Academy · EXIM Lab</title>
<style>/* CSS_HERE */</style>
</head>
<body>
<header><div class="wrap top">
<div class="wordmark"><svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><path fill="#036d61" d="M2 11 19 1l18 10-8 5-10-6-9 5v10l9 5v9L2 29Z"/><path fill="#f27342" d="m14 18 6-4 7 4 10-5v16L22 39V27l7-4v-2l-9 5-6-3Z"/></svg><span>BBXNEXUS <em>Academy</em></span></div>
<div class="languages" role="group" aria-label="Language / भाषा"><button id="mr" lang="mr">मराठी</button><button id="en" lang="en">English</button></div>
</div></header>
<main class="wrap">
<section class="mast">
<div class="lead">
<div class="eyebrow"><span></span> EXIM LAB &nbsp; / &nbsp; 01 &nbsp; · &nbsp; <b data-i="practice"></b></div>
<h1 data-i="heading"></h1><p data-i="intro"></p>
</div>
<svg class="harbor" role="img" aria-label="An illustrated container ship at the port" viewBox="0 0 500 231">
<defs><pattern id="ribs" width="7" height="22" patternUnits="userSpaceOnUse"><path d="M2 0v22" opacity=".17" stroke="#083c42" stroke-width="2"/></pattern></defs>
<circle cx="355" cy="96" r="79" fill="#fed17b"/>
<path d="M15 160 74 101l36 29 58-44 59 46 89-43 74 64 80-35 30 24v53H12" fill="#acd8c7"/>
<g fill="none" stroke="#528e85" stroke-width="4"><path d="M384 179v-85h38v85m-40-84 28-52 27 54M306 92h155M310 92l100-49 49 48m-66 43h32m-41 32 37-70m-34 0 35 66"/><path d="M332 91v39m17-39v39" stroke-width="2"/></g>
<path fill="#e66739" d="M320 123h42v21h-42z"/><path d="M21 178q52-12 120 0t152 0q63-8 149 0h58v54H0z" fill="#5db9ac"/>
<path d="M37 143h308l22-12h57l-31 52H76Z" fill="#103f4b"/><path d="M61 170h339l-8 14H77Z" fill="#ec7143"/>
<path fill="#fff8e8" d="M65 95h58v49H65zM60 83h71v15H60z"/><path d="M88 83V57m-8 11h20" stroke="#123d43" stroke-width="3"/>
<path d="M72 90h49m-47 17h34m-34 12h18" stroke="#103f4b" stroke-width="6" stroke-dasharray="7 4"/>
<g stroke="#e5f7e8" stroke-width="2"><path fill="#eb7845" d="M136 117h66v26h-66zm135 0h65v26h-65z"/><path fill="#06766d" d="M203 117h67v26h-67zm-67-26h66v26h-66z"/><path fill="#ffbe61" d="M203 91h67v26h-67z"/></g>
<path d="M136 92h134v25h65v26H136Z" fill="url(#ribs)"/><g stroke="#fbffed" fill="none" stroke-width="3" stroke-linecap="round"><path d="M5 188q31-8 64 0t69 0 70 0 69 0 70 0 69 0 69 0M91 203h56m84 6h88m69-8h61M188 53q12-9 23 2 7-12 20-8M257 34q8-5 13 2 6-9 13-5"/></g>
</svg></section>
<div class="lower">
<section class="panel formpanel">
<div class="sectiontitle"><h2 data-i="case"></h2><button id="reset" class="textbtn" data-i="reset"></button></div>
<p class="sub" data-i="sub"></p>
<div id="fields"></div>
<div class="quick"><button id="scenario" data-i="more"></button><button id="shock" data-i="cut"></button></div>
<div class="readout" aria-live="polite" aria-atomic="true"><div class="summary"><div><small id="totalLabel"></small><strong id="profit"></strong></div><span id="badge"></span></div><div id="metrics"></div></div>
<p class="fine" data-i="limits"></p>
</section>
<section class="panel activity">
<div class="sectiontitle"><h2 data-i="challenge"></h2><span class="score" id="score"></span></div>
<div class="steps" id="steps"></div>
<div id="lesson" aria-live="polite"></div>
<section class="verify">
<h3 data-i="review"></h3><p class="sub" data-i="reviewtext"></p>
<div class="reviewline"><label for="claim" data-i="submitted"></label><div class="proposal"><button id="sign" type="button" aria-label="Change sign">±</button><input id="claim" inputmode="decimal" autocomplete="off" placeholder="₹"><button class="darkbtn" id="compare" data-i="compare"></button></div></div>
<p class="response" id="verified" role="status"></p>
<div class="quick" id="human" hidden><button id="keep" data-i="keep"></button><button id="revise" data-i="revise"></button></div>
<p class="fine" id="downloadStatus" role="status"></p>
</section></section></div>
<footer><b>BBXNEXUS Academy</b><span data-i="privacy"></span></footer>
</main>
<script>/* ENGINE_HERE */</script>
<script>/* APP_HERE */</script>
</body></html>
