"use client";

import { memo } from "react";

/**
 * Media simulation filters for the study viewer.
 * `charcoal`  – monochrome, boosted contrast, paper grain
 * `watercolor` – softened, flatter washes, paper texture, pigment pooling at edges
 * `oilpastel` – waxy posterised colour, crayon wobble, paper tooth, edge ridges
 */
export const MediaFilterDefs = memo(function MediaFilterDefs() {
  return (
    <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden>
      <filter id="gw-charcoal" colorInterpolationFilters="sRGB">
        <feColorMatrix type="saturate" values="0" result="mono" />
        <feComponentTransfer in="mono" result="graded">
          <feFuncR type="linear" slope="1.55" intercept="-0.28" />
          <feFuncG type="linear" slope="1.55" intercept="-0.28" />
          <feFuncB type="linear" slope="1.55" intercept="-0.28" />
        </feComponentTransfer>
        <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" seed="11" result="noise" />
        <feColorMatrix
          in="noise"
          type="matrix"
          values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 1 0"
          result="grain"
        />
        <feBlend in="grain" in2="graded" mode="overlay" result="textured" />
        <feGaussianBlur in="textured" stdDeviation="0.4" />
      </filter>

      <filter id="gw-watercolor" colorInterpolationFilters="sRGB">
        <feGaussianBlur stdDeviation="0.85" result="soft" />
        <feColorMatrix in="soft" type="saturate" values="1.3" result="pigment" />
        <feComponentTransfer in="pigment" result="wash">
          <feFuncR type="discrete" tableValues="0.05 0.15 0.25 0.35 0.45 0.55 0.65 0.75 0.85 0.95" />
          <feFuncG type="discrete" tableValues="0.05 0.15 0.25 0.35 0.45 0.55 0.65 0.75 0.85 0.95" />
          <feFuncB type="discrete" tableValues="0.05 0.15 0.25 0.35 0.45 0.55 0.65 0.75 0.85 0.95" />
        </feComponentTransfer>
        {/* paper tooth */}
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="5" result="grainNoise" />
        <feColorMatrix
          in="grainNoise"
          type="matrix"
          values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 1 0"
          result="grainGray"
        />
        <feComponentTransfer in="grainGray" result="paper">
          <feFuncR type="linear" slope="0.17" intercept="0.85" />
          <feFuncG type="linear" slope="0.17" intercept="0.85" />
          <feFuncB type="linear" slope="0.17" intercept="0.85" />
        </feComponentTransfer>
        <feBlend in="paper" in2="wash" mode="multiply" result="textured" />
        {/* pigment pooling: halo where dilated brightness exceeds the wash */}
        <feMorphology in="wash" operator="dilate" radius="1" result="dilated" />
        <feComposite in="dilated" in2="wash" operator="arithmetic" k1="0" k2="1" k3="-1" k4="0" result="halo" />
        <feColorMatrix in="halo" type="luminanceToAlpha" result="haloAlpha" />
        <feFlood floodColor="#4a3f33" floodOpacity="0.45" result="edgeInk" />
        <feComposite in="edgeInk" in2="haloAlpha" operator="in" result="edges" />
        <feMerge>
          <feMergeNode in="textured" />
          <feMergeNode in="edges" />
        </feMerge>
      </filter>

      <filter id="gw-oilpastel" colorInterpolationFilters="sRGB">
        {/* waxy colour: saturate, gentle contrast, then posterise into flat steps */}
        <feColorMatrix type="saturate" values="1.35" result="vivid" />
        <feComponentTransfer in="vivid" result="graded">
          <feFuncR type="linear" slope="1.25" intercept="-0.12" />
          <feFuncG type="linear" slope="1.25" intercept="-0.12" />
          <feFuncB type="linear" slope="1.25" intercept="-0.12" />
        </feComponentTransfer>
        <feComponentTransfer in="graded" result="wax">
          <feFuncR type="discrete" tableValues="0.08 0.22 0.36 0.5 0.64 0.78 0.92" />
          <feFuncG type="discrete" tableValues="0.08 0.22 0.36 0.5 0.64 0.78 0.92" />
          <feFuncB type="discrete" tableValues="0.08 0.22 0.36 0.5 0.64 0.78 0.92" />
        </feComponentTransfer>
        {/* crayon wobble: the edge of every wax shape trembles a little */}
        <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="4" seed="7" result="wobbleNoise" />
        <feDisplacementMap in="wax" in2="wobbleNoise" scale="6" xChannelSelector="R" yChannelSelector="G" result="wobbled" />
        {/* paper tooth showing through the wax */}
        <feTurbulence type="fractalNoise" baseFrequency="0.35" numOctaves="3" seed="3" result="toothNoise" />
        <feColorMatrix in="toothNoise" type="matrix" values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 1 0" result="toothGray" />
        <feComponentTransfer in="toothGray" result="tooth">
          <feFuncR type="linear" slope="0.22" intercept="0.79" />
          <feFuncG type="linear" slope="0.22" intercept="0.79" />
          <feFuncB type="linear" slope="0.22" intercept="0.79" />
        </feComponentTransfer>
        <feBlend in="tooth" in2="wobbled" mode="overlay" result="textured" />
        {/* a darker ridge where wax piles up at the edges of a shape */}
        <feMorphology in="wax" operator="dilate" radius="1" result="dilated" />
        <feComposite in="dilated" in2="wax" operator="arithmetic" k1="0" k2="1" k3="-1" k4="0" result="halo" />
        <feColorMatrix in="halo" type="luminanceToAlpha" result="haloAlpha" />
        <feFlood floodColor="#3a2f28" floodOpacity="0.3" result="ridgeInk" />
        <feComposite in="ridgeInk" in2="haloAlpha" operator="in" result="ridges" />
        <feMerge>
          <feMergeNode in="textured" />
          <feMergeNode in="ridges" />
        </feMerge>
      </filter>
    </svg>
  );
});
