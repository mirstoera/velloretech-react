/**
 * VELLORETECH — Unified Professional Icon System (Lucide Outline Standard)
 * Implements Apple / Linear / Stripe minimal outline iconography.
 * Stroke: 1.85px, ViewBox: 0 0 24 24, Round caps & joins.
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.lucide = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Official Lucide outline icon definitions
  const ICONS = {
    'activity': [
      ['path', { d: 'M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.48 12H2' }]
    ],
    'alert-circle': [
      ['circle', { cx: '12', cy: '12', r: '10' }],
      ['line', { x1: '12', x2: '12', y1: '8', y2: '12' }],
      ['line', { x1: '12', x2: '12.01', y1: '16', y2: '16' }]
    ],
    'arrow-left': [
      ['path', { d: 'm12 19-7-7 7-7' }],
      ['path', { d: 'M19 12H5' }]
    ],
    'arrow-right': [
      ['path', { d: 'M5 12h14' }],
      ['path', { d: 'm12 5 7 7-7 7' }]
    ],
    'arrow-up-right': [
      ['path', { d: 'M7 7h10v10' }],
      ['path', { d: 'M7 17 17 7' }]
    ],
    'award': [
      ['circle', { cx: '12', cy: '8', r: '6' }],
      ['path', { d: 'M15.477 12.89 17 22l-5-3-5 3 1.523-9.11' }]
    ],
    'briefcase': [
      ['path', { d: 'M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16' }],
      ['rect', { width: '20', height: '14', x: '2', y: '6', rx: '2' }]
    ],
    'building-2': [
      ['path', { d: 'M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z' }],
      ['path', { d: 'M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2' }],
      ['path', { d: 'M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2' }],
      ['path', { d: 'M10 6h4' }],
      ['path', { d: 'M10 10h4' }],
      ['path', { d: 'M10 14h4' }],
      ['path', { d: 'M10 18h4' }]
    ],
    'calculator': [
      ['rect', { width: '16', height: '20', x: '4', y: '2', rx: '2' }],
      ['line', { x1: '8', x2: '16', y1: '6', y2: '6' }],
      ['line', { x1: '16', x2: '16', y1: '14', y2: '18' }],
      ['path', { d: 'M16 10h.01' }],
      ['path', { d: 'M12 10h.01' }],
      ['path', { d: 'M8 10h.01' }],
      ['path', { d: 'M12 14h.01' }],
      ['path', { d: 'M8 14h.01' }],
      ['path', { d: 'M12 18h.01' }],
      ['path', { d: 'M8 18h.01' }]
    ],
    'calendar': [
      ['path', { d: 'M8 2v4' }],
      ['path', { d: 'M16 2v4' }],
      ['rect', { width: '18', height: '18', x: '3', y: '4', rx: '2' }],
      ['path', { d: 'M3 10h18' }]
    ],
    'calendar-check': [
      ['path', { d: 'M8 2v4' }],
      ['path', { d: 'M16 2v4' }],
      ['rect', { width: '18', height: '18', x: '3', y: '4', rx: '2' }],
      ['path', { d: 'M3 10h18' }],
      ['path', { d: 'm9 16 2 2 4-4' }]
    ],
    'calendar-day': [
      ['path', { d: 'M8 2v4' }],
      ['path', { d: 'M16 2v4' }],
      ['rect', { width: '18', height: '18', x: '3', y: '4', rx: '2' }],
      ['path', { d: 'M3 10h18' }],
      ['path', { d: 'M8 14h.01' }]
    ],
    'check': [
      ['path', { d: 'M20 6 9 17l-5-5' }]
    ],
    'check-circle': [
      ['path', { d: 'M22 11.08V12a10 10 0 1 1-5.93-9.14' }],
      ['path', { d: 'm9 11 3 3L22 4' }]
    ],
    'check-circle-2': [
      ['circle', { cx: '12', cy: '12', r: '10' }],
      ['path', { d: 'm9 12 2 2 4-4' }]
    ],
    'chevron-down': [
      ['path', { d: 'm6 9 6 6 6-6' }]
    ],
    'chevron-right': [
      ['path', { d: 'm9 18 6-6-6-6' }]
    ],
    'chevron-up': [
      ['path', { d: 'm18 15-6-6-6 6' }]
    ],
    'city': [
      ['path', { d: 'M2 22h20' }],
      ['path', { d: 'M7 2v20' }],
      ['path', { d: 'M17 2v20' }],
      ['path', { d: 'M2 12h5' }],
      ['path', { d: 'M2 17h5' }],
      ['path', { d: 'M17 12h5' }],
      ['path', { d: 'M17 17h5' }],
      ['path', { d: 'M7 7h10' }],
      ['path', { d: 'M7 12h10' }],
      ['path', { d: 'M7 17h10' }]
    ],
    'clock': [
      ['circle', { cx: '12', cy: '12', r: '10' }],
      ['polyline', { points: '12 6 12 12 16 14' }]
    ],
    'cloud-download': [
      ['path', { d: 'M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242' }],
      ['path', { d: 'M12 12v9' }],
      ['path', { d: 'm8 17 4 4 4-4' }]
    ],
    'code-2': [
      ['path', { d: 'm18 16 4-4-4-4' }],
      ['path', { d: 'm6 8-4 4 4 4' }],
      ['path', { d: 'm14.5 4-5 16' }]
    ],
    'compass': [
      ['circle', { cx: '12', cy: '12', r: '10' }],
      ['polygon', { points: '16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76' }]
    ],
    'cpu': [
      ['rect', { width: '16', height: '16', x: '4', y: '4', rx: '2' }],
      ['rect', { width: '6', height: '6', x: '9', y: '9', rx: '1' }],
      ['path', { d: 'M15 2v2' }],
      ['path', { d: 'M15 20v2' }],
      ['path', { d: 'M2 15h2' }],
      ['path', { d: 'M2 9h2' }],
      ['path', { d: 'M20 15h2' }],
      ['path', { d: 'M20 9h2' }],
      ['path', { d: 'M9 2v2' }],
      ['path', { d: 'M9 20v2' }]
    ],
    'credit-card': [
      ['rect', { width: '20', height: '14', x: '2', y: '5', rx: '2' }],
      ['line', { x1: '2', x2: '22', y1: '10', y2: '10' }]
    ],
    'database': [
      ['ellipse', { cx: '12', cy: '5', rx: '9', ry: '3' }],
      ['path', { d: 'M3 5V19A9 3 0 0 0 21 19V5' }],
      ['path', { d: 'M3 12A9 3 0 0 0 21 12' }]
    ],
    'external-link': [
      ['path', { d: 'M15 3h6v6' }],
      ['path', { d: 'M10 14 21 3' }],
      ['path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }]
    ],
    'file-check': [
      ['path', { d: 'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z' }],
      ['path', { d: 'M14 2v4a2 2 0 0 0 2 2h4' }],
      ['path', { d: 'm9 15 2 2 4-4' }]
    ],
    'file-contract': [
      ['path', { d: 'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z' }],
      ['path', { d: 'M14 2v4a2 2 0 0 0 2 2h4' }],
      ['path', { d: 'M8 13h8' }],
      ['path', { d: 'M8 17h6' }]
    ],
    'file-text': [
      ['path', { d: 'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z' }],
      ['path', { d: 'M14 2v4a2 2 0 0 0 2 2h4' }],
      ['path', { d: 'M10 9H8' }],
      ['path', { d: 'M16 13H8' }],
      ['path', { d: 'M16 17H8' }]
    ],
    'gift': [
      ['rect', { x: '3', y: '8', width: '18', height: '4', rx: '1' }],
      ['path', { d: 'M12 8v13' }],
      ['path', { d: 'M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7' }],
      ['path', { d: 'M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5' }]
    ],
    'globe': [
      ['circle', { cx: '12', cy: '12', r: '10' }],
      ['path', { d: 'M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20' }],
      ['path', { d: 'M2 12h20' }]
    ],
    'graduation-cap': [
      ['path', { d: 'M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z' }],
      ['path', { d: 'M22 10v6' }],
      ['path', { d: 'M6 12.5V16a6 3 0 0 0 12 0v-3.5' }]
    ],
    'headphones': [
      ['path', { d: 'M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3' }]
    ],
    'headset': [
      ['path', { d: 'M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z' }],
      ['path', { d: 'M21 16v2a4 4 0 0 1-4 4h-5' }]
    ],
    'indian-rupee': [
      ['path', { d: 'M6 3h12' }],
      ['path', { d: 'M6 8h12' }],
      ['path', { d: 'm6 13 8.5 8' }],
      ['path', { d: 'M6 13h3a4 4 0 0 0 0-8' }]
    ],
    'laptop': [
      ['path', { d: 'M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16' }]
    ],
    'layers': [
      ['path', { d: 'm12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z' }],
      ['path', { d: 'm22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65' }],
      ['path', { d: 'm22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65' }]
    ],
    'layout': [
      ['rect', { width: '18', height: '18', x: '3', y: '3', rx: '2' }],
      ['path', { d: 'M3 9h18' }],
      ['path', { d: 'M9 21V9' }]
    ],
    'life-buoy': [
      ['circle', { cx: '12', cy: '12', r: '10' }],
      ['circle', { cx: '12', cy: '12', r: '4' }],
      ['line', { x1: '4.93', x2: '9.17', y1: '4.93', y2: '9.17' }],
      ['line', { x1: '14.83', x2: '19.07', y1: '14.83', y2: '19.07' }],
      ['line', { x1: '14.83', x2: '19.07', y1: '9.17', y2: '4.93' }],
      ['line', { x1: '4.93', x2: '9.17', y1: '19.07', y2: '14.83' }]
    ],
    'lightbulb': [
      ['path', { d: 'M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5' }],
      ['path', { d: 'M9 18h6' }],
      ['path', { d: 'M10 22h4' }]
    ],
    'loader-2': [
      ['path', { d: 'M21 12a9 9 0 1 1-6.219-8.56' }]
    ],
    'lock': [
      ['rect', { width: '18', height: '11', x: '3', y: '11', rx: '2', ry: '2' }],
      ['path', { d: 'M7 11V7a5 5 0 0 1 10 0v4' }]
    ],
    'map-pin': [
      ['path', { d: 'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0' }],
      ['circle', { cx: '12', cy: '10', r: '3' }]
    ],
    'menu': [
      ['line', { x1: '4', x2: '20', y1: '12', y2: '12' }],
      ['line', { x1: '4', x2: '20', y1: '6', y2: '6' }],
      ['line', { x1: '4', x2: '20', y1: '18', y2: '18' }]
    ],
    'message-circle': [
      ['path', { d: 'M7.9 20A9 9 0 1 0 4 16.1L2 22Z' }]
    ],
    'message-square': [
      ['path', { d: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' }]
    ],
    'minus': [
      ['path', { d: 'M5 12h14' }]
    ],
    'network': [
      ['rect', { x: '16', y: '16', width: '6', height: '6', rx: '1' }],
      ['rect', { x: '2', y: '16', width: '6', height: '6', rx: '1' }],
      ['rect', { x: '9', y: '2', width: '6', height: '6', rx: '1' }],
      ['path', { d: 'M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3' }],
      ['path', { d: 'M12 12V8' }]
    ],
    'phone': [
      ['path', { d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z' }]
    ],
    'plus': [
      ['path', { d: 'M5 12h14' }],
      ['path', { d: 'M12 5v14' }]
    ],
    'printer': [
      ['path', { d: 'M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2' }],
      ['path', { d: 'M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6' }],
      ['rect', { x: '6', y: '14', width: '12', height: '8', rx: '1' }]
    ],
    'receipt': [
      ['path', { d: 'M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z' }],
      ['path', { d: 'M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8' }],
      ['path', { d: 'M12 17.5v-11' }]
    ],
    'refresh-cw': [
      ['path', { d: 'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8' }],
      ['path', { d: 'M21 3v5h-5' }],
      ['path', { d: 'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16' }],
      ['path', { d: 'M8 16H3v5' }]
    ],
    'rocket': [
      ['path', { d: 'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z' }],
      ['path', { d: 'm12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z' }],
      ['path', { d: 'M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0' }],
      ['path', { d: 'M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5' }]
    ],
    'scan-barcode': [
      ['path', { d: 'M3 7V5a2 2 0 0 1 2-2h2' }],
      ['path', { d: 'M17 3h2a2 2 0 0 1 2 2v2' }],
      ['path', { d: 'M21 17v2a2 2 0 0 1-2 2h-2' }],
      ['path', { d: 'M7 21H5a2 2 0 0 1-2-2v-2' }],
      ['path', { d: 'M7 8v8' }],
      ['path', { d: 'M12 8v8' }],
      ['path', { d: 'M17 8v8' }]
    ],
    'school': [
      ['path', { d: 'm4 6 8-4 8 4' }],
      ['path', { d: 'm18 10 4 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8l4-2' }],
      ['path', { d: 'M14 22v-4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v4' }],
      ['path', { d: 'M18 5v17' }],
      ['path', { d: 'M6 5v17' }],
      ['circle', { cx: '12', cy: '9', r: '2' }]
    ],
    'search': [
      ['circle', { cx: '11', cy: '11', r: '8' }],
      ['path', { d: 'm21 21-4.3-4.3' }]
    ],
    'send': [
      ['path', { d: 'm22 2-7 20-4-9-9-4Z' }],
      ['path', { d: 'M22 2 11 13' }]
    ],
    'server': [
      ['rect', { width: '20', height: '8', x: '2', y: '2', rx: '2' }],
      ['rect', { width: '20', height: '8', x: '2', y: '14', rx: '2' }],
      ['line', { x1: '6', x2: '6.01', y1: '6', y2: '6' }],
      ['line', { x1: '6', x2: '6.01', y1: '18', y2: '18' }]
    ],
    'shield': [
      ['path', { d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z' }]
    ],
    'shield-check': [
      ['path', { d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z' }],
      ['path', { d: 'm9 12 2 2 4-4' }]
    ],
    'shopping-cart': [
      ['circle', { cx: '8', cy: '21', r: '1' }],
      ['circle', { cx: '19', cy: '21', r: '1' }],
      ['path', { d: 'M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12' }]
    ],
    'sitemap': [
      ['rect', { width: '6', height: '6', x: '9', y: '2', rx: '1' }],
      ['rect', { width: '6', height: '6', x: '2', y: '16', rx: '1' }],
      ['rect', { width: '6', height: '6', x: '16', y: '16', rx: '1' }],
      ['path', { d: 'M5 16v-4h14v4' }],
      ['path', { d: 'M12 8v4' }]
    ],
    'smartphone': [
      ['rect', { width: '14', height: '20', x: '5', y: '2', rx: '2', ry: '2' }],
      ['path', { d: 'M12 18h.01' }]
    ],
    'sparkles': [
      ['path', { d: 'm12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z' }],
      ['path', { d: 'M5 3v4' }],
      ['path', { d: 'M19 17v4' }],
      ['path', { d: 'M3 5h4' }],
      ['path', { d: 'M17 19h4' }]
    ],
    'store': [
      ['path', { d: 'm2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7' }],
      ['path', { d: 'M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8' }],
      ['path', { d: 'M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4' }],
      ['path', { d: 'M2 7h20' }]
    ],
    'terminal': [
      ['polyline', { points: '4 17 10 11 4 5' }],
      ['line', { x1: '12', x2: '20', y1: '19', y2: '19' }]
    ],
    'trending-up': [
      ['polyline', { points: '22 7 13.5 15.5 8.5 10.5 2 17' }],
      ['polyline', { points: '16 7 22 7 22 13' }]
    ],
    'users': [
      ['path', { d: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' }],
      ['circle', { cx: '9', cy: '7', r: '4' }],
      ['path', { d: 'M22 21v-2a4 4 0 0 0-3-3.87' }],
      ['path', { d: 'M16 3.13a4 4 0 0 1 0 7.75' }]
    ],
    'video': [
      ['path', { d: 'm16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.934a.5.5 0 0 0-.777-.416L16 11Z' }],
      ['rect', { width: '14', height: '12', x: '2', y: '6', rx: '2' }]
    ],
    'whatsapp': [
      ['path', { d: 'M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21' }],
      ['path', { d: 'M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1' }]
    ],
    'wifi-off': [
      ['path', { d: 'M12 20h.01' }],
      ['path', { d: 'M8.5 16.429a5 5 0 0 1 7 0' }],
      ['path', { d: 'M5 12.859a10 10 0 0 1 5.17-2.69' }],
      ['path', { d: 'M19 12.859a10 10 0 0 0-2.007-1.523' }],
      ['path', { d: 'M2 8.82a15 15 0 0 1 4.177-2.643' }],
      ['path', { d: 'M22 8.82a15 15 0 0 0-11.288-3.764' }],
      ['line', { x1: '2', x2: '22', y1: '2', y2: '22' }]
    ],
    'fingerprint': [
      ['path', { d: 'M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4' }],
      ['path', { d: 'M14 13.12c0 2.38 0 6.38-1 8.88' }],
      ['path', { d: 'M17.29 21.02c.12-.6.43-2.3.5-3.02' }],
      ['path', { d: 'M2 12a10 10 0 0 1 18-6' }],
      ['path', { d: 'M2 16h.01' }],
      ['path', { d: 'M21.8 16c.2-2 .131-5.354 0-6' }],
      ['path', { d: 'M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2' }],
      ['path', { d: 'M8.65 22c.21-.66.45-1.32.57-2' }],
      ['path', { d: 'M9 6.8a6 6 0 0 1 9 5.2v2' }]
    ],
    'plug': [
      ['path', { d: 'M12 22v-5' }],
      ['path', { d: 'M9 8V2' }],
      ['path', { d: 'M15 8V2' }],
      ['path', { d: 'M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z' }]
    ],
    'tag': [
      ['path', { d: 'M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z' }],
      ['circle', { cx: '7.5', cy: '7.5', r: '.5', fill: 'currentColor' }]
    ],
    'utensils': [
      ['path', { d: 'M18 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2' }],
      ['path', { d: 'M15 2v10' }],
      ['path', { d: 'M15 15v7' }],
      ['path', { d: 'M6 2v12a3 3 0 0 0 3 3h1v5' }],
      ['path', { d: 'M6 7h4' }]
    ],
    'cake': [
      ['path', { d: 'M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8' }],
      ['path', { d: 'M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1' }],
      ['path', { d: 'M2 21h20' }],
      ['path', { d: 'M7 8v3' }],
      ['path', { d: 'M12 8v3' }],
      ['path', { d: 'M17 8v3' }],
      ['path', { d: 'M7 4h.01' }],
      ['path', { d: 'M12 4h.01' }],
      ['path', { d: 'M17 4h.01' }]
    ],
    'help-circle': [
      ['circle', { cx: '12', cy: '12', r: '10' }],
      ['path', { d: 'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3' }],
      ['path', { d: 'M12 17h.01' }]
    ],
    'circle-dot': [
      ['circle', { cx: '12', cy: '12', r: '10' }],
      ['circle', { cx: '12', cy: '12', r: '1' }]
    ],
    'user': [
      ['path', { d: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2' }],
      ['circle', { cx: '12', cy: '7', r: '4' }]
    ],
    'mail': [
      ['rect', { width: '20', height: '16', x: '2', y: '4', rx: '2' }],
      ['path', { d: 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' }]
    ],
    'x': [
      ['path', { d: 'M18 6 6 18' }],
      ['path', { d: 'm6 6 12 12' }]
    ],
    'x-circle': [
      ['circle', { cx: '12', cy: '12', r: '10' }],
      ['path', { d: 'm15 9-6 6' }],
      ['path', { d: 'm9 9 6 6' }]
    ],
    'zap': [
      ['polygon', { points: '13 2 3 14 12 14 11 22 21 10 12 10 13 2' }]
    ]
  };

  /**
   * Helper to build SVG DOM node for a Lucide icon
   */
  function createSvgIcon(name, attrs = {}) {
    const iconName = (name || '').toLowerCase().trim().replace(/^lucide-/, '');
    const elements = ICONS[iconName];
    if (!elements) {
      console.error(`Unknown Lucide icon "${iconName}".`);
      return createSvgIcon('help-circle', attrs);
    }

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', attrs.stroke || 'currentColor');
    svg.setAttribute('stroke-width', attrs['stroke-width'] || '1.85');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');

    const width = attrs.width || attrs.size || '1em';
    const height = attrs.height || attrs.size || '1em';
    svg.setAttribute('width', width);
    svg.setAttribute('height', height);

    const baseClass = `lucide lucide-${iconName}`;
    svg.setAttribute('class', attrs.class ? `${baseClass} ${attrs.class}` : baseClass);

    if (attrs['aria-hidden']) svg.setAttribute('aria-hidden', attrs['aria-hidden']);
    if (attrs['role']) svg.setAttribute('role', attrs['role']);

    elements.forEach(([tag, tagAttrs]) => {
      const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
      Object.entries(tagAttrs).forEach(([k, v]) => el.setAttribute(k, v));
      svg.appendChild(el);
    });

    return svg;
  }

  /**
   * Scans DOM and replaces <i data-lucide="..."> or renders icons
   */
  function createIcons(options = {}) {
    const root = options.root || document;
    const elements = root.querySelectorAll('[data-lucide], i.lucide');

    elements.forEach(el => {
      const name = el.getAttribute('data-lucide') || el.dataset.lucide;
      if (!name) return;

      const attrs = {
        class: el.className ? el.className.split(/\s+/).filter(className => className && className !== 'lucide').join(' ') : '',
        'stroke-width': el.getAttribute('data-stroke-width') || options.strokeWidth || '1.85',
        'aria-hidden': el.getAttribute('aria-hidden') || 'true'
      };

      // Preserve style attribute if any
      const style = el.getAttribute('style');

      const svg = createSvgIcon(name, attrs);
      if (style) svg.setAttribute('style', style);

      el.parentNode.replaceChild(svg, el);
    });
  }

  // Auto-run on DOM ready
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => createIcons());
    } else {
      createIcons();
    }
  }

  return {
    createIcons,
    createSvgIcon,
    icons: ICONS
  };
});
