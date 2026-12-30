/**
 * Estilos del preview: copia de styles.css de cm-web-payload como texto, para @tailwindcss/browser.
 * Incluye tw-animate-css y shadcn/tailwind.css porque en el navegador solo se puede importar tailwindcss.
 */
const previewStyles = /* css */ `
/* ─────────────────────────────────────────────
   IMPORTS — siempre primero, antes de todo
───────────────────────────────────────────── */
@import 'tailwindcss';
@property --tw-animation-delay{syntax:"*";inherits:false;initial-value:0s}@property --tw-animation-direction{syntax:"*";inherits:false;initial-value:normal}@property --tw-animation-duration{syntax:"*";inherits:false}@property --tw-animation-fill-mode{syntax:"*";inherits:false;initial-value:none}@property --tw-animation-iteration-count{syntax:"*";inherits:false;initial-value:1}@property --tw-enter-blur{syntax:"*";inherits:false;initial-value:0}@property --tw-enter-opacity{syntax:"*";inherits:false;initial-value:1}@property --tw-enter-rotate{syntax:"*";inherits:false;initial-value:0}@property --tw-enter-scale{syntax:"*";inherits:false;initial-value:1}@property --tw-enter-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-enter-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-exit-blur{syntax:"*";inherits:false;initial-value:0}@property --tw-exit-opacity{syntax:"*";inherits:false;initial-value:1}@property --tw-exit-rotate{syntax:"*";inherits:false;initial-value:0}@property --tw-exit-scale{syntax:"*";inherits:false;initial-value:1}@property --tw-exit-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-exit-translate-y{syntax:"*";inherits:false;initial-value:0}@theme inline{--animation-delay-0: 0s; --animation-delay-75: 75ms; --animation-delay-100: .1s; --animation-delay-150: .15s; --animation-delay-200: .2s; --animation-delay-300: .3s; --animation-delay-500: .5s; --animation-delay-700: .7s; --animation-delay-1000: 1s; --animation-repeat-0: 0; --animation-repeat-1: 1; --animation-repeat-infinite: infinite; --animation-direction-normal: normal; --animation-direction-reverse: reverse; --animation-direction-alternate: alternate; --animation-direction-alternate-reverse: alternate-reverse; --animation-fill-mode-none: none; --animation-fill-mode-forwards: forwards; --animation-fill-mode-backwards: backwards; --animation-fill-mode-both: both; --percentage-0: 0; --percentage-5: .05; --percentage-10: .1; --percentage-15: .15; --percentage-20: .2; --percentage-25: .25; --percentage-30: .3; --percentage-35: .35; --percentage-40: .4; --percentage-45: .45; --percentage-50: .5; --percentage-55: .55; --percentage-60: .6; --percentage-65: .65; --percentage-70: .7; --percentage-75: .75; --percentage-80: .8; --percentage-85: .85; --percentage-90: .9; --percentage-95: .95; --percentage-100: 1; --percentage-translate-full: 1; --animate-in: enter var(--tw-animation-duration,var(--tw-duration,.15s))var(--tw-ease,ease)var(--tw-animation-delay,0s)var(--tw-animation-iteration-count,1)var(--tw-animation-direction,normal)var(--tw-animation-fill-mode,none); --animate-out: exit var(--tw-animation-duration,var(--tw-duration,.15s))var(--tw-ease,ease)var(--tw-animation-delay,0s)var(--tw-animation-iteration-count,1)var(--tw-animation-direction,normal)var(--tw-animation-fill-mode,none); @keyframes enter { from { opacity: var(--tw-enter-opacity,1); transform: translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0)scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1))rotate(var(--tw-enter-rotate,0)); filter: blur(var(--tw-enter-blur,0)); }}@keyframes exit { to { opacity: var(--tw-exit-opacity,1); transform: translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0)scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1))rotate(var(--tw-exit-rotate,0)); filter: blur(var(--tw-exit-blur,0)); }}--animate-accordion-down: accordion-down var(--tw-animation-duration,var(--tw-duration,.2s))var(--tw-ease,ease-out)var(--tw-animation-delay,0s)var(--tw-animation-iteration-count,1)var(--tw-animation-direction,normal)var(--tw-animation-fill-mode,none); --animate-accordion-up: accordion-up var(--tw-animation-duration,var(--tw-duration,.2s))var(--tw-ease,ease-out)var(--tw-animation-delay,0s)var(--tw-animation-iteration-count,1)var(--tw-animation-direction,normal)var(--tw-animation-fill-mode,none); --animate-collapsible-down: collapsible-down var(--tw-animation-duration,var(--tw-duration,.2s))var(--tw-ease,ease-out)var(--tw-animation-delay,0s)var(--tw-animation-iteration-count,1)var(--tw-animation-direction,normal)var(--tw-animation-fill-mode,none); --animate-collapsible-up: collapsible-up var(--tw-animation-duration,var(--tw-duration,.2s))var(--tw-ease,ease-out)var(--tw-animation-delay,0s)var(--tw-animation-iteration-count,1)var(--tw-animation-direction,normal)var(--tw-animation-fill-mode,none); @keyframes accordion-down { from { height: 0; }to { height: var(--radix-accordion-content-height,var(--bits-accordion-content-height,var(--reka-accordion-content-height,var(--kb-accordion-content-height,var(--ngp-accordion-content-height,auto))))); }}@keyframes accordion-up { from { height: var(--radix-accordion-content-height,var(--bits-accordion-content-height,var(--reka-accordion-content-height,var(--kb-accordion-content-height,var(--ngp-accordion-content-height,auto))))); }to { height: 0; }}@keyframes collapsible-down { from { height: 0; }to { height: var(--radix-collapsible-content-height,var(--bits-collapsible-content-height,var(--reka-collapsible-content-height,var(--kb-collapsible-content-height,auto)))); }}@keyframes collapsible-up { from { height: var(--radix-collapsible-content-height,var(--bits-collapsible-content-height,var(--reka-collapsible-content-height,var(--kb-collapsible-content-height,auto)))); }to { height: 0; }}--animate-caret-blink: caret-blink 1.25s ease-out infinite; @keyframes caret-blink { 0%,70%,100% { opacity: 1; }20%,50% { opacity: 0; }}}@utility animation-duration-*{--tw-animation-duration: calc(--value(number)*1ms); --tw-animation-duration: --value(--animation-duration-*,[duration],"initial",[*]); animation-duration: calc(--value(number)*1ms); animation-duration: --value(--animation-duration-*,[duration],"initial",[*]);}@utility delay-*{animation-delay: calc(--value(number)*1ms); animation-delay: --value(--animation-delay-*,[duration],"initial",[*]); --tw-animation-delay: calc(--value(number)*1ms); --tw-animation-delay: --value(--animation-delay-*,[duration],"initial",[*]);}@utility repeat-*{animation-iteration-count: --value(--animation-repeat-*,number,"initial",[*]); --tw-animation-iteration-count: --value(--animation-repeat-*,number,"initial",[*]);}@utility direction-*{animation-direction: --value(--animation-direction-*,"initial",[*]); --tw-animation-direction: --value(--animation-direction-*,"initial",[*]);}@utility fill-mode-*{animation-fill-mode: --value(--animation-fill-mode-*,"initial",[*]); --tw-animation-fill-mode: --value(--animation-fill-mode-*,"initial",[*]);}@utility running{animation-play-state: running;}@utility paused{animation-play-state: paused;}@utility play-state-*{animation-play-state: --value("initial",[*]);}@utility blur-in{--tw-enter-blur: 20px;}@utility blur-in-*{--tw-enter-blur: calc(--value(number)*1px); --tw-enter-blur: --value(--blur-*,[*]);}@utility blur-out{--tw-exit-blur: 20px;}@utility blur-out-*{--tw-exit-blur: calc(--value(number)*1px); --tw-exit-blur: --value(--blur-*,[*]);}@utility fade-in{--tw-enter-opacity: 0;}@utility fade-in-*{--tw-enter-opacity: calc(--value(number)/100); --tw-enter-opacity: --value(--percentage-*,[*]);}@utility fade-out{--tw-exit-opacity: 0;}@utility fade-out-*{--tw-exit-opacity: calc(--value(number)/100); --tw-exit-opacity: --value(--percentage-*,[*]);}@utility zoom-in{--tw-enter-scale: 0;}@utility zoom-in-*{--tw-enter-scale: calc(--value(number)*1%); --tw-enter-scale: calc(--value(ratio)); --tw-enter-scale: --value(--percentage-*,[*]);}@utility -zoom-in-*{--tw-enter-scale: calc(--value(number)*-1%); --tw-enter-scale: calc(--value(ratio)*-1); --tw-enter-scale: --value(--percentage-*,[*]);}@utility zoom-out{--tw-exit-scale: 0;}@utility zoom-out-*{--tw-exit-scale: calc(--value(number)*1%); --tw-exit-scale: calc(--value(ratio)); --tw-exit-scale: --value(--percentage-*,[*]);}@utility -zoom-out-*{--tw-exit-scale: calc(--value(number)*-1%); --tw-exit-scale: calc(--value(ratio)*-1); --tw-exit-scale: --value(--percentage-*,[*]);}@utility spin-in{--tw-enter-rotate: 30deg;}@utility spin-in-*{--tw-enter-rotate: calc(--value(number)*1deg); --tw-enter-rotate: calc(--value(ratio)*360deg); --tw-enter-rotate: --value(--rotate-*,[*]);}@utility -spin-in{--tw-enter-rotate: -30deg;}@utility -spin-in-*{--tw-enter-rotate: calc(--value(number)*-1deg); --tw-enter-rotate: calc(--value(ratio)*-360deg); --tw-enter-rotate: --value(--rotate-*,[*]);}@utility spin-out{--tw-exit-rotate: 30deg;}@utility spin-out-*{--tw-exit-rotate: calc(--value(number)*1deg); --tw-exit-rotate: calc(--value(ratio)*360deg); --tw-exit-rotate: --value(--rotate-*,[*]);}@utility -spin-out{--tw-exit-rotate: -30deg;}@utility -spin-out-*{--tw-exit-rotate: calc(--value(number)*-1deg); --tw-exit-rotate: calc(--value(ratio)*-360deg); --tw-exit-rotate: --value(--rotate-*,[*]);}@utility slide-in-from-top{--tw-enter-translate-y: -100%;}@utility slide-in-from-top-*{--tw-enter-translate-y: calc(--value(integer)*var(--spacing)*-1); --tw-enter-translate-y: calc(--value(--percentage-*,--percentage-translate-*)*-100%); --tw-enter-translate-y: calc(--value(ratio)*-100%); --tw-enter-translate-y: calc(--value(--translate-*,[percentage],[length])*-1);}@utility slide-in-from-bottom{--tw-enter-translate-y: 100%;}@utility slide-in-from-bottom-*{--tw-enter-translate-y: calc(--value(integer)*var(--spacing)); --tw-enter-translate-y: calc(--value(--percentage-*,--percentage-translate-*)*100%); --tw-enter-translate-y: calc(--value(ratio)*100%); --tw-enter-translate-y: --value(--translate-*,[percentage],[length]);}@utility slide-in-from-left{--tw-enter-translate-x: -100%;}@utility slide-in-from-left-*{--tw-enter-translate-x: calc(--value(integer)*var(--spacing)*-1); --tw-enter-translate-x: calc(--value(--percentage-*,--percentage-translate-*)*-100%); --tw-enter-translate-x: calc(--value(ratio)*-100%); --tw-enter-translate-x: calc(--value(--translate-*,[percentage],[length])*-1);}@utility slide-in-from-right{--tw-enter-translate-x: 100%;}@utility slide-in-from-right-*{--tw-enter-translate-x: calc(--value(integer)*var(--spacing)); --tw-enter-translate-x: calc(--value(--percentage-*,--percentage-translate-*)*100%); --tw-enter-translate-x: calc(--value(ratio)*100%); --tw-enter-translate-x: --value(--translate-*,[percentage],[length]);}@utility slide-in-from-start{&:dir(ltr){ --tw-enter-translate-x: -100%; }&:dir(rtl){ --tw-enter-translate-x: 100%; }}@utility slide-in-from-start-*{&:where(:dir(ltr),[dir="ltr"],[dir="ltr"]*){ --tw-enter-translate-x: calc(--value(integer)*var(--spacing)*-1); --tw-enter-translate-x: calc(--value(--percentage-*,--percentage-translate-*)*-100%); --tw-enter-translate-x: calc(--value(ratio)*-100%); --tw-enter-translate-x: calc(--value(--translate-*,[percentage],[length])*-1); }&:where(:dir(rtl),[dir="rtl"],[dir="rtl"]*){ --tw-enter-translate-x: calc(--value(integer)*var(--spacing)); --tw-enter-translate-x: calc(--value(--percentage-*,--percentage-translate-*)*100%); --tw-enter-translate-x: calc(--value(ratio)*100%); --tw-enter-translate-x: --value(--translate-*,[percentage],[length]); }}@utility slide-in-from-end{&:dir(ltr){ --tw-enter-translate-x: 100%; }&:dir(rtl){ --tw-enter-translate-x: -100%; }}@utility slide-in-from-end-*{&:where(:dir(ltr),[dir="ltr"],[dir="ltr"]*){ --tw-enter-translate-x: calc(--value(integer)*var(--spacing)); --tw-enter-translate-x: calc(--value(--percentage-*,--percentage-translate-*)*100%); --tw-enter-translate-x: calc(--value(ratio)*100%); --tw-enter-translate-x: --value(--translate-*,[percentage],[length]); }&:where(:dir(rtl),[dir="rtl"],[dir="rtl"]*){ --tw-enter-translate-x: calc(--value(integer)*var(--spacing)*-1); --tw-enter-translate-x: calc(--value(--percentage-*,--percentage-translate-*)*-100%); --tw-enter-translate-x: calc(--value(ratio)*-100%); --tw-enter-translate-x: calc(--value(--translate-*,[percentage],[length])*-1); }}@utility slide-out-to-top{--tw-exit-translate-y: -100%;}@utility slide-out-to-top-*{--tw-exit-translate-y: calc(--value(integer)*var(--spacing)*-1); --tw-exit-translate-y: calc(--value(--percentage-*,--percentage-translate-*)*-100%); --tw-exit-translate-y: calc(--value(ratio)*-100%); --tw-exit-translate-y: calc(--value(--translate-*,[percentage],[length])*-1);}@utility slide-out-to-bottom{--tw-exit-translate-y: 100%;}@utility slide-out-to-bottom-*{--tw-exit-translate-y: calc(--value(integer)*var(--spacing)); --tw-exit-translate-y: calc(--value(--percentage-*,--percentage-translate-*)*100%); --tw-exit-translate-y: calc(--value(ratio)*100%); --tw-exit-translate-y: --value(--translate-*,[percentage],[length]);}@utility slide-out-to-left{--tw-exit-translate-x: -100%;}@utility slide-out-to-left-*{--tw-exit-translate-x: calc(--value(integer)*var(--spacing)*-1); --tw-exit-translate-x: calc(--value(--percentage-*,--percentage-translate-*)*-100%); --tw-exit-translate-x: calc(--value(ratio)*-100%); --tw-exit-translate-x: calc(--value(--translate-*,[percentage],[length])*-1);}@utility slide-out-to-right{--tw-exit-translate-x: 100%;}@utility slide-out-to-right-*{--tw-exit-translate-x: calc(--value(integer)*var(--spacing)); --tw-exit-translate-x: calc(--value(--percentage-*,--percentage-translate-*)*100%); --tw-exit-translate-x: calc(--value(ratio)*100%); --tw-exit-translate-x: --value(--translate-*,[percentage],[length]);}@utility slide-out-to-start{&:dir(ltr){ --tw-exit-translate-x: -100%; }&:dir(rtl){ --tw-exit-translate-x: 100%; }}@utility slide-out-to-start-*{&:where(:dir(ltr),[dir="ltr"],[dir="ltr"]*){ --tw-exit-translate-x: calc(--value(integer)*var(--spacing)*-1); --tw-exit-translate-x: calc(--value(--percentage-*,--percentage-translate-*)*-100%); --tw-exit-translate-x: calc(--value(ratio)*-100%); --tw-exit-translate-x: calc(--value(--translate-*,[percentage],[length])*-1); }&:where(:dir(rtl),[dir="rtl"],[dir="rtl"]*){ --tw-exit-translate-x: calc(--value(integer)*var(--spacing)); --tw-exit-translate-x: calc(--value(--percentage-*,--percentage-translate-*)*100%); --tw-exit-translate-x: calc(--value(ratio)*100%); --tw-exit-translate-x: --value(--translate-*,[percentage],[length]); }}@utility slide-out-to-end{&:dir(ltr){ --tw-exit-translate-x: 100%; }&:dir(rtl){ --tw-exit-translate-x: -100%; }}@utility slide-out-to-end-*{&:where(:dir(ltr),[dir="ltr"],[dir="ltr"]*){ --tw-exit-translate-x: calc(--value(integer)*var(--spacing)); --tw-exit-translate-x: calc(--value(--percentage-*,--percentage-translate-*)*100%); --tw-exit-translate-x: calc(--value(ratio)*100%); --tw-exit-translate-x: --value(--translate-*,[percentage],[length]); }&:where(:dir(rtl),[dir="rtl"],[dir="rtl"]*){ --tw-exit-translate-x: calc(--value(integer)*var(--spacing)*-1); --tw-exit-translate-x: calc(--value(--percentage-*,--percentage-translate-*)*-100%); --tw-exit-translate-x: calc(--value(ratio)*-100%); --tw-exit-translate-x: calc(--value(--translate-*,[percentage],[length])*-1); }}
@theme inline {
  @keyframes accordion-down {
    from {
      height: 0;
    }
    to {
      height: var(
        --radix-accordion-content-height,
        var(--accordion-panel-height, auto)
      );
    }
  }

  @keyframes accordion-up {
    from {
      height: var(
        --radix-accordion-content-height,
        var(--accordion-panel-height, auto)
      );
    }
    to {
      height: 0;
    }
  }
}

/* Custom variants */
@custom-variant data-open {
  &:where([data-state="open"]),
  &:where([data-open]:not([data-open="false"])) {
    @slot;
  }
}

@custom-variant data-closed {
  &:where([data-state="closed"]),
  &:where([data-closed]:not([data-closed="false"])) {
    @slot;
  }
}

@custom-variant data-checked {
  &:where([data-state="checked"]),
  &:where([data-checked]:not([data-checked="false"])) {
    @slot;
  }
}

@custom-variant data-unchecked {
  &:where([data-state="unchecked"]),
  &:where([data-unchecked]:not([data-unchecked="false"])) {
    @slot;
  }
}

@custom-variant data-selected {
  &:where([data-selected="true"]) {
    @slot;
  }
}

@custom-variant data-disabled {
  &:where([data-disabled="true"]),
  &:where([data-disabled]:not([data-disabled="false"])) {
    @slot;
  }
}

@custom-variant data-active {
  &:where([data-state="active"]),
  &:where([data-active]:not([data-active="false"])) {
    @slot;
  }
}

@custom-variant data-horizontal {
  &:where([data-orientation="horizontal"]) {
    @slot;
  }
}

@custom-variant data-vertical {
  &:where([data-orientation="vertical"]) {
    @slot;
  }
}

@utility no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

/* @custom-variant dark (&:is(.dark *), .dark &); */
@custom-variant dark (&:where(.dark, .dark *));

@layer components {
  /* Base Layer */
  [class*='text-gradient-'] {
    background-image: linear-gradient(
      var(--gradient-angle, 95deg),
      var(--gradient-from),
      var(--gradient-to)
    );
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    -webkit-text-fill-color: transparent;
    text-shadow: none;
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
  }

  /* Variants */
  .text-gradient-100 {
    --gradient-from: var(--color-tertiary-700, #e0a33c);
    --gradient-to: var(--color-error-600, #d8483f);
  }

  .text-gradient-200 {
    --gradient-from: var(--color-secondary-300, #7fd4ff);
    --gradient-to: var(--color-primary-600, #1150c8);
  }

  .text-gradient-300 {
    --gradient-from: var(--color-success-300, #7fd4ff);
    --gradient-to: var(--color-success-500, #46c98b);
  }

  .text-gradient-400 {
    --gradient-from: var(--color-violet-900, #e0a33c);
    --gradient-to: var(--color-violet-500, #d8483f);
  }

  /* Dark Mode */
  .dark .text-gradient-100 {
    --gradient-from: var(--color-tertiary-700, #e0a33c);
    --gradient-to: var(--color-error-600, #d8483f);
  }

  .dark .text-gradient-200 {
    --gradient-from: var(--color-secondary-700, #7fd4ff);
    --gradient-to: var(--color-primary-300, #1150c8);
  }

  .dark .text-gradient-300 {
    --gradient-from: var(--color-success-500, #7fd4ff);
    --gradient-to: var(--color-success-300, #46c98b);
  }

  .dark .text-gradient-400 {
    --gradient-from: var(--color-violet-500, #e0a33c);
    --gradient-to: var(--color-violet-900, #d8483f);
  }
}

/* ─────────────────────────────────────────────
   @theme — design tokens primitivos
───────────────────────────────────────────── */
@theme {
  /* Primary */
  --color-primary-100: var(--project-primary-100);
  --color-primary-200: var(--project-primary-200);
  --color-primary-300: var(--project-primary-300);
  --color-primary-400: var(--project-primary-400);
  --color-primary-500: var(--project-primary-500);
  --color-primary-600: var(--project-primary-600);
  --color-primary-700: var(--project-primary-700);
  --color-primary-800: var(--project-primary-800);
  --color-primary-900: var(--project-primary-900);
  --color-primary-1000: var(--project-primary-1000);

  /* Secondary */
  --color-secondary-100: var(--project-secondary-100);
  --color-secondary-200: var(--project-secondary-200);
  --color-secondary-300: var(--project-secondary-300);
  --color-secondary-400: var(--project-secondary-400);
  --color-secondary-500: var(--project-secondary-500);
  --color-secondary-600: var(--project-secondary-600);
  --color-secondary-700: var(--project-secondary-700);
  --color-secondary-800: var(--project-secondary-800);
  --color-secondary-900: var(--project-secondary-900);
  --color-secondary-1000: var(--project-secondary-1000);

  /* Tertiary */
  --color-tertiary-100: var(--project-tertiary-100);
  --color-tertiary-200: var(--project-tertiary-200);
  --color-tertiary-300: var(--project-tertiary-300);
  --color-tertiary-400: var(--project-tertiary-400);
  --color-tertiary-500: var(--project-tertiary-500);
  --color-tertiary-600: var(--project-tertiary-600);
  --color-tertiary-700: var(--project-tertiary-700);
  --color-tertiary-800: var(--project-tertiary-800);
  --color-tertiary-900: var(--project-tertiary-900);
  --color-tertiary-1000: var(--project-tertiary-1000);

  /* Neutral */
  --color-neutral-100: var(--project-neutral-100);
  --color-neutral-200: var(--project-neutral-200);
  --color-neutral-300: var(--project-neutral-300);
  --color-neutral-400: var(--project-neutral-400);
  --color-neutral-500: var(--project-neutral-500);
  --color-neutral-600: var(--project-neutral-600);
  --color-neutral-700: var(--project-neutral-700);
  --color-neutral-800: var(--project-neutral-800);
  --color-neutral-900: var(--project-neutral-900);
  --color-neutral-1000: var(--project-neutral-1000);

  /* Extras */
  --color-extra-100: var(--project-extra-100);
  --color-extra-200: var(--project-extra-200);

  /* Success */
  --color-success-100: #052e16;
  --color-success-200: #14532d;
  --color-success-300: #166534;
  --color-success-400: #15803d;
  --color-success-500: #22c55e;

  /* Warning */
  --color-warning-100: #431407;
  --color-warning-200: #7c2d12;
  --color-warning-300: #9a3412;
  --color-warning-400: #c2410c;
  --color-warning-500: #f97316;

  /* Error */
  --color-error-100: #2d0a0a;
  --color-error-200: #450a0a;
  --color-error-300: #7f1d1d;
  --color-error-400: #991b1b;
  --color-error-500: #ef4444;

  /* Info */
  --color-info-100: #0c1a2e;
  --color-info-200: #1e3a5f;
  --color-info-300: #1d4ed8;
  --color-info-400: #2563eb;
  --color-info-500: #60a5fa;

  /* Loading */
  --color-loading-100: #1a0533;
  --color-loading-200: #2e1065;
  --color-loading-300: #4c1d95;
  --color-loading-400: #6d28d9;
  --color-loading-500: #a78bfa;

  --color-white: #ffffff;
  --color-black: #000000;

  --font-primary: var(--project-font-primary), sans-serif;
  --font-secondary: var(--project-font-secondary), sans-serif;
  --font-tertiary: var(--project-font-tertiary), sans-serif;
  --font-body: var(--project-font-body), system-ui, sans-serif;

  --text-size-12: 80px;
  --text-size-11: 64px;
  --text-size-10: 55px;
  --text-size-9: 48px;
  --text-size-8: 42px;
  --text-size-7: 36px;
  --text-size-6: 28px;
  --text-size-5: 20px;
  --text-size-4: 18px;
  --text-size-3: 16px;
  --text-size-2: 14px;
  --text-size-1: 12px;

  --leading-1: 1;
  --leading-2: 1.1;
  --leading-3: 1.2;
  --leading-4: 1.3;
  --leading-5: 1.4;
  --leading-6: 1.5;
  --leading-7: 1.6;
  --leading-8: 1.75;

  --radius-sm: 5px;
  --radius-md: 20px;
  --radius-lg: 24px;
  --radius-full: 9999px;

  --shadow-xs: var(--project-shadow-sm, 0px 2px 4px 1px rgba(0, 0, 0, 0.15));
  --shadow-sm: var(--project-shadow-sm, 0px 4px 4px 0px rgba(0, 0, 0, 0.25));
  --shadow-md: var(--project-shadow-md, 0px 4px 4px 0px rgba(0, 0, 0, 0.45));
  --shadow-lg: var(--project-shadow-lg, 0px 4px 48px 4px rgba(0, 0, 0, 0.85));

  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 12px;
  --spacing-lg: 16px;
  --spacing-xl: 20px;
  --spacing-2xl: 24px;
  --spacing-3xl: 32px;
  --spacing-4xl: 48px;
  --spacing-5xl: 64px;
  --spacing-6xl: 80px;

  --max-width-layout-sm: 1080px;
  --max-width-layout-md: 1280px;
  --max-width-layout-lg: 1440px;
  --max-width-layout-xl: 1600px;

  --animate-accordion-down: accordion-down 0.2s ease-out;
  --animate-accordion-up: accordion-up 0.2s ease-out;
}

/* ─────────────────────────────────────────────
   @theme inline — tokens de shadcn/ui
───────────────────────────────────────────── */
@theme inline {
  /* --font-heading: var(--font-mono);
  --font-mono: var(--font-mono); */
  --color-text: var(--project-text-color);
  --color-sidebar-ring: var(--sidebar-ring);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar: var(--sidebar);
  --color-chart-5: var(--chart-5);
  --color-chart-4: var(--chart-4);
  --color-chart-3: var(--chart-3);
  --color-chart-2: var(--chart-2);
  --color-chart-1: var(--chart-1);
  --color-ring: var(--ring);
  --color-input: var(--input);
  --color-border: var(--border);
  --color-destructive: var(--destructive);
  --color-accent-foreground: var(--accent-foreground);
  --color-accent: var(--accent);
  --color-muted-foreground: var(--muted-foreground);
  --color-muted: var(--muted);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-secondary: var(--secondary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary: var(--primary);
  --color-popover-foreground: var(--popover-foreground);
  --color-popover: var(--popover);
  --color-card-foreground: var(--card-foreground);
  --color-card: var(--card);
  --color-foreground: var(--foreground);
  --color-background: var(--background);
  --radius-sm: calc(var(--radius) * 0.6);
  --radius-md: calc(var(--radius) * 0.8);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) * 1.4);
  --radius-2xl: calc(var(--radius) * 1.8);
  --radius-3xl: calc(var(--radius) * 2.2);
  --radius-4xl: calc(var(--radius) * 2.6);
  --animate-accordion-down: accordion-down 0.2s ease-out;
  --animate-accordion-up: accordion-up 0.2s ease-out;
}

/* ─────────────────────────────────────────────
   :root y .dark — valores concretos del proyecto
───────────────────────────────────────────── */
:root {
  /* Primary */
  --project-primary-100: #001c3b;
  --project-primary-200: #003060;
  --project-primary-300: #004787;
  --project-primary-400: #005fb0;
  --project-primary-500: #0077dc;
  --project-primary-600: #3291fc;
  --project-primary-700: #73adff;
  --project-primary-800: #a6cbff;
  --project-primary-900: #d5e3ff;
  --project-primary-1000: #ebf1ff;

  /* Secondary */
  --project-secondary-100: #001d32;
  --project-secondary-200: #003352;
  --project-secondary-300: #004b74;
  --project-secondary-400: #006399;
  --project-secondary-500: #007dbf;
  --project-secondary-600: #0098e6;
  --project-secondary-700: #4ab3ff;
  --project-secondary-800: #94ccff;
  --project-secondary-900: #cde5ff;
  --project-secondary-1000: #e7f2ff;

  /* Tertiary */
  --project-tertiary-100: #2f1500;
  --project-tertiary-200: #4e2600;
  --project-tertiary-300: #6f3900;
  --project-tertiary-400: #914c00;
  --project-tertiary-500: #b66100;
  --project-tertiary-600: #dc7600;
  --project-tertiary-700: #fd8f24;
  --project-tertiary-800: #ffb77f;
  --project-tertiary-900: #ffdcc4;
  --project-tertiary-1000: #ffede3;

  /* Neutral */
  --project-neutral-100: #000000;
  --project-neutral-200: #181c20;
  --project-neutral-300: #2d3135;
  --project-neutral-400: #43474c;
  --project-neutral-500: #5b5f63;
  --project-neutral-600: #74777c;
  --project-neutral-700: #8d9196;
  --project-neutral-800: #a8abb0;
  --project-neutral-900: #c3c7cc;
  --project-neutral-1000: #ffffff;

  /* Extras */
  --project-extra-100: #4cd6ff;
  --project-extra-200: #fafafa;

  /* Fonts */
  --project-font-primary: var(--font-stack-sans-notch);
  --project-font-secondary: var(--font-microgramma);
  --project-font-tertiary: var(--font-michroma);
  --project-font-body: var(--font-space-grotesk);

  --gradient-primary: linear-gradient(to right, #00a6fb, #006494);
  --gradient-background: linear-gradient(135deg, #001522 0%, #00293c 50%, #003554 100%);

  --glass-card: rgba(0, 41, 60, 0.5);
  --glass-navbar: rgba(0, 21, 34, 0.5);
  --border-glass: rgba(157, 202, 254, 0.34);

  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.205 0 0);
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.556 0 0);
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --border: oklch(0.922 0 0);
  --input: oklch(0.922 0 0);
  --ring: oklch(0.708 0 0);
  --chart-1: oklch(0.87 0 0);
  --chart-2: oklch(0.556 0 0);
  --chart-3: oklch(0.439 0 0);
  --chart-4: oklch(0.371 0 0);
  --chart-5: oklch(0.269 0 0);
  --radius: 0.625rem;
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: oklch(0.205 0 0);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.708 0 0);

  --project-text-color: var(--color-black);

  /* Extra Variables */
  --nav-height: 5.5rem;
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.205 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.205 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.922 0 0);
  --primary-foreground: oklch(0.205 0 0);
  --secondary: oklch(0.269 0 0);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --accent: oklch(0.269 0 0);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.704 0.191 22.216);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 15%);
  --ring: oklch(0.556 0 0);
  --chart-1: oklch(0.87 0 0);
  --chart-2: oklch(0.556 0 0);
  --chart-3: oklch(0.439 0 0);
  --chart-4: oklch(0.371 0 0);
  --chart-5: oklch(0.269 0 0);
  --sidebar: oklch(0.205 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.556 0 0);

  --project-text-color: var(--color-white);
}

/* ─────────────────────────────────────────────
   BASE STYLES — reset global
───────────────────────────────────────────── */
*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  font-size: 16px;
  line-height: 24px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  scroll-behavior: smooth;
}

html,
body,
#app {
  height: 100%;
}

body {
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 24px;
  margin: 0;
  color: var(--color-text);
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

a {
  color: currentColor;
  &:focus {
    opacity: 0.8;
    outline: none;
  }
  &:active {
    opacity: 0.7;
    outline: none;
  }
}

svg {
  vertical-align: middle;
}

/* ─────────────────────────────────────────────
   SHIKI — bloques de código del blog
───────────────────────────────────────────── */
.shiki {
  overflow-x: auto;
  padding: var(--spacing-lg);
  font-size: 13px;
  line-height: var(--leading-7);
  color: var(--shiki-light);
  background-color: var(--shiki-light-bg);
}

.shiki span {
  color: var(--shiki-light);
}

.dark .shiki {
  color: var(--shiki-dark);
  background-color: var(--shiki-dark-bg);
}

.dark .shiki span {
  color: var(--shiki-dark);
}

/* max-content keeps the background running the full scroll width — without it
   a long line scrolls past where the background stops. */
.shiki code {
  display: block;
  width: max-content;
  min-width: 100%;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
}

/* ─────────────────────────────────────────────
   @layer base — utilidades base de shadcn
───────────────────────────────────────────── */
@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  /* body {
    @apply bg-neutral-900 text-foreground dark:bg-neutral-200;
  } */
  button {
    @apply outline-none focus:outline-none focus-visible:outline-none;
  }
  img {
    max-width: 100%;
    height: auto;
    display: block;
  }
}

/* ─────────────────────────────────────────────
   KEYFRAMES
───────────────────────────────────────────── */
@keyframes accordion-down {
  from {
    height: 0;
    overflow: hidden;
  }
  to {
    height: var(--radix-accordion-content-height);
    overflow: hidden;
  }
}

@keyframes accordion-up {
  from {
    height: var(--radix-accordion-content-height);
    overflow: hidden;
  }
  to {
    height: 0;
    overflow: hidden;
  }
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeDown {
  from {
    opacity: 0;
    transform: translateY(-30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeLeft {
  from {
    opacity: 0;
    transform: translateX(40px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeRight {
  from {
    opacity: 0;
    transform: translateX(-40px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0px);
  }
}

@keyframes zoomIn {
  from {
    opacity: 0;
    transform: scale(0.92);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes blurIn {
  from {
    opacity: 0;
    filter: blur(8px);
  }
  to {
    opacity: 1;
    filter: blur(0);
  }
}

@keyframes panel-in {
  from {
    opacity: 0;
    transform: translateY(25px) scale(0.9);
    filter: blur(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0px);
  }
}

@keyframes panel-out {
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0px);
  }
  to {
    opacity: 0;
    transform: translateY(25px) scale(0.9);
    filter: blur(6px);
  }
}

@property --border-angle {
  syntax: '<angle>';
  initial-value: 0deg;
  inherits: false;
}

@keyframes borderRotate {
  from {
    --border-angle: 0deg;
  }
  to {
    --border-angle: 360deg;
  }
}

@property --border-glow-angle {
  syntax: '<angle>';
  initial-value: 0deg;
  inherits: false;
}

@keyframes borderGlowRotate {
  to {
    --border-glow-angle: 360deg;
  }
}

@keyframes glitch-main {
  0%,
  15%,
  30%,
  85%,
  100% {
    transform: translate(0);
  }
  5% {
    transform: translate(-2px, 1px);
  }
  10% {
    transform: translate(2px, -1px);
  }
  20% {
    transform: translate(-1px, 2px);
  }
  25% {
    transform: translate(1px, -2px);
  }
  88% {
    transform: translate(-3px, 1px);
  }
  92% {
    transform: translate(3px, -2px);
  }
  96% {
    transform: translate(-1px, 3px);
  }
}

@keyframes glitch-top {
  0%,
  15%,
  30%,
  85%,
  100% {
    transform: translateX(-3px);
    opacity: 0;
  }
  5% {
    transform: translateX(5px);
    opacity: 0.9;
  }
  10% {
    transform: translateX(-5px);
    opacity: 0.7;
  }
  20% {
    transform: translateX(4px);
    opacity: 0.8;
  }
  25% {
    transform: translateX(-3px);
    opacity: 0.5;
  }
  88% {
    transform: translateX(6px);
    opacity: 0.9;
  }
  92% {
    transform: translateX(-6px);
    opacity: 0.7;
  }
  96% {
    transform: translateX(4px);
    opacity: 0.8;
  }
}

@keyframes glitch-bottom {
  0%,
  15%,
  30%,
  85%,
  100% {
    transform: translateX(3px);
    opacity: 0;
  }
  5% {
    transform: translateX(-5px);
    opacity: 0.9;
  }
  10% {
    transform: translateX(5px);
    opacity: 0.7;
  }
  20% {
    transform: translateX(-4px);
    opacity: 0.8;
  }
  25% {
    transform: translateX(3px);
    opacity: 0.5;
  }
  88% {
    transform: translateX(-6px);
    opacity: 0.9;
  }
  92% {
    transform: translateX(6px);
    opacity: 0.7;
  }
  96% {
    transform: translateX(-4px);
    opacity: 0.8;
  }
}

@keyframes spinner-fade {
  0% {
    opacity: 1;
  }
  9% {
    opacity: 0.2;
  }
  9.1% {
    opacity: 0.2;
  }
  100% {
    opacity: 0.2;
  }
}

@keyframes marqueeLeft {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@keyframes marqueeRight {
  from {
    transform: translateX(-50%);
  }
  to {
    transform: translateX(0);
  }
}

/* ─────────────────────────────────────────────
   @utility — utilidades simples
───────────────────────────────────────────── */
@utility animate-marquee-left {
  animation: marqueeLeft 40s linear infinite;
}

@utility animate-marquee-right {
  animation: marqueeRight 40s linear infinite;
}

@utility animate-fade-up {
  animation: fadeUp 0.1s ease-out;
}

@utility animate-fade-down {
  animation: fadeDown 0.1s ease-in;
}

@utility animate-fade-left {
  animation: fadeLeft 1s ease-out;
}

@utility animate-fade-right {
  animation: fadeRight 1s ease-out;
}

@utility animate-fade-in {
  animation: fadeIn 0.8s ease-out;
}

@utility animate-fade-in-simple {
  animation: fadeIn 0.8s ease-out;
}

@utility animate-zoom-in {
  animation: zoomIn 0.7s ease-out;
}

@utility animate-blur-in {
  animation: blurIn 0.3s ease-out;
}

@utility dialog-overlay-in {
  animation: fadeIn 0.25s ease-out;
}

@utility dialog-content-in {
  animation: panel-in 0.35s cubic-bezier(0.16, 1, 0.3, 1) both;
}

@utility animate-panel-out {
  animation: panel-out 0.3s cubic-bezier(0.16, 1, 0.3, 1) both;
}

@utility bg-gradient-light {
  background-image:
    linear-gradient(rgba(0, 166, 251, 0.15) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 166, 251, 0.15) 1px, transparent 1px),
    radial-gradient(circle, rgba(0, 166, 251, 0.4) 1px, transparent 1px),
    linear-gradient(
      120deg,
      var(--color-secondary-900) 0%,
      var(--color-neutral-1000) 30%,
      var(--color-neutral-1000) 85%,
      var(--color-primary-900) 100%
    );
  background-size:
    35px 35px,
    35px 35px,
    35px 35px,
    100% 100%;
  background-repeat: repeat, repeat, repeat, no-repeat;
  background-attachment: scroll, scroll, scroll, fixed;
}

@utility bg-gradient-dark {
  background-image:
    radial-gradient(circle, rgba(0, 166, 251, 0.2) 0.8px, transparent 1px),
    linear-gradient(rgba(0, 166, 251, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 166, 251, 0.1) 1px, transparent 1px),
    linear-gradient(
      120deg,
      var(--color-secondary-100) 0%,
      var(--color-neutral-100) 33.3%,
      var(--color-neutral-100) 66.6%,
      var(--color-tertiary-100) 100%
    );
  background-size:
    35px 35px,
    35px 35px,
    35px 35px,
    100% 100%;
  background-repeat: repeat, repeat, repeat, no-repeat;
  background-attachment: scroll, scroll, scroll, fixed;
}

/* Media Queries:  */

@media (min-width: 1024px) {
  :root {
    --nav-height: 6.5rem;
  }
}

/* ─────────────────────────────────────────────
   CLASES DE COMPONENTE — pseudo-elementos
───────────────────────────────────────────── */
.animate-panel-in {
  animation: panel-in 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.animate-border-spin {
  position: relative;
  overflow: hidden;
}

.animate-border-spin::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 2px;
  background: conic-gradient(
    from var(--border-angle),
    transparent 70%,
    var(--spin-color, var(--color-secondary-600)) 100%
  );
  mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: exclude;
  -webkit-mask-composite: xor;
  animation: borderRotate 3s linear infinite;
  pointer-events: none;
  z-index: 1;
}

.dark .animate-border-spin::before {
  --spin-color: var(--color-extra-100);
}

.animate-border-glow {
  position: relative;
  overflow: visible;
  display: inline-flex;
  border-radius: 4px;
  isolation: isolate;
}

.animate-border-glow::before {
  content: '';
  position: absolute;
  inset: -3px;
  border-radius: inherit;
  background: conic-gradient(
    from var(--border-glow-angle),
    transparent 0%,
    transparent 72%,
    color-mix(in srgb, var(--color-primary-400) 15%, transparent) 82%,
    color-mix(in srgb, var(--color-primary-400) 55%, transparent) 90%,
    var(--color-primary-400) 96%,
    white 100%
  );
  animation: borderGlowRotate 2.8s linear infinite;
  z-index: -1;
  pointer-events: none;
}

.animate-border-glow::after {
  content: '';
  position: absolute;
  inset: -3px;
  border-radius: inherit;
  background: conic-gradient(
    from var(--border-glow-angle),
    transparent 0%,
    transparent 72%,
    color-mix(in srgb, var(--color-primary-400) 30%, transparent) 88%,
    color-mix(in srgb, var(--color-primary-400) 70%, transparent) 96%,
    var(--color-primary-400) 100%
  );
  filter: blur(7px);
  animation: borderGlowRotate 2.8s linear infinite;
  z-index: -1;
  pointer-events: none;
}

.text-gradient {
  background: linear-gradient(90deg, #22c55e, #00a6fb);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.glitch-wrapper {
  position: relative;
  display: inline-block;
}

.glitch-img {
  position: relative;
  z-index: 10;
  animation: glitch-main 2s infinite;
}

.glitch-layer-top,
.glitch-layer-bottom {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  opacity: 0;
}

.glitch-layer-top {
  animation: glitch-top 2s infinite;
  clip-path: polygon(0 0, 100% 0, 100% 35%, 0 35%);
  filter: hue-rotate(180deg) saturate(2);
  mix-blend-mode: screen;
}

.glitch-layer-bottom {
  animation: glitch-bottom 2s infinite;
  clip-path: polygon(0 65%, 100% 65%, 100% 100%, 0 100%);
  filter: hue-rotate(300deg) saturate(2);
  mix-blend-mode: screen;
}
`

export default previewStyles
