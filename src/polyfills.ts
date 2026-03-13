/*
 * This file includes polyfills needed by Angular and is loaded before the app.
 * You can add your own extra polyfills to this file.
 *
 * This file is divided into 2 sections:
 *   1. Browser polyfills. These are applied before loading ZoneJS and are sorted by browsers.
 *   2. Application imports. Files imported after ZoneJS that should be loaded before your main
 *      file.
 *
 * The current setup is for so-called "evergreen" browsers; the last versions of browsers that
 * automatically update themselves. This includes recent versions of Safari, Chrome (including
 * Opera), Edge on the desktop, and iOS and Chrome on mobile.
 *
 * Learn more in https://angular.io/guide/browser-support
 */

/***************************************************************************************************
 * BROWSER POLYFILLS
 */

/**
 * By default, zone.js will patch all possible macroTask and DomEvents
 * user can disable parts of macroTask/DomEvents patch by setting following flags
 * because those flags need to be set before `zone.js` being loaded, and webpack
 * will put import in the top of bundle, so user need to create a separate file
 * in this directory (for example: zone-flags.ts), and put the following flags
 * into that file, and then add the new file to the polyfills array of angular.json
 * the file order should be: [zone-flags.ts, zone.js]
 *
 * // (window as any).__Zone_disable_requestAnimationFrame = true; // disable patch requestAnimationFrame
 * // (window as any).__Zone_disable_on_property = true; // disable patch onProperty such as onclick
 * // (window as any).__zone_symbol__UNPATCHED_EVENTS = ['scroll', 'mousemove']; // disable patch specified eventNames
 *
 *  in the past, the existing import 'zone.js'; mechanism used in main.ts
 *  was sufficient, but with Angular 15+ and the new build system,
 *  it is often better to have a dedicated polyfills file or configuration.
 *  However, for Angular 17 default setup, zone.js is often imported directly in angular.json "polyfills" array.
 *  But since I am manually creating files, it is safer to have this file and ensure angular.json points to it
 *  OR ensure angular.json polyfills array contains 'zone.js'.
 *
 *  Checking angular.json (Step 239):
 *  "polyfills": "zone.js"
 *
 *  So this file might not be strictly needed if 'zone.js' is the only polyfill.
 *  However, to be safe and standard, having a polyfills.ts is good practice if we want to add more.
 *  But wait, my angular.json says `"polyfills": "zone.js"`. This means it looks for node_modules/zone.js.
 *  It does NOT look for src/polyfills.ts unless I change it.
 *
 *  The error was about tsconfig.app.json. Let's fix that first.
 */

import 'zone.js';  // Included with Angular CLI.
