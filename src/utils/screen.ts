// Functions related to screen sizing and responsiveness

import { ScaledSize } from 'react-native';

// Screen falls within break point if LESS THAN values defined here
const MOBILE_BREAKPOINT = 426;
const TABLET_BREAKPOINT = 1025;
// Desktop breakpoint is defined as GREATER THAN OR EQUAL TO if it is the last one
// Desktops could potentially have multiple break points - adjust according to project
const DESKTOP1_BREAKPOINT = 1200;
// const DESKTOP2_BREAKPOINT = 1441;


// This is the width of the screen in the design in figma, sketch, etc
// Other screen sizes within the break points are scaled to size
const MOBILE_REFERENCE_WIDTH = 393;
const TABLET_REFERENCE_WIDTH = 1024;
const DESKTOP1_REFERENCE_WIDTH = 1512;


// This is the size of a font in the design in figma, sketch, etc
// Other screen sizes within the break points are scaled to size
const MOBILE_FONTSIZE_REF = 16;
const TABLET_FONTSIZE_REF = 16;
const DESKTOP1_FONTSIZE_REF = 16;


//
export const getScreenType = (wd: ScaledSize) => {
  const screenWidth = wd.width;
  return {
    isLandscape: screenWidth > wd.height,
    isMobile: screenWidth < MOBILE_BREAKPOINT,
    isTablet: (screenWidth >= MOBILE_BREAKPOINT) && (screenWidth < TABLET_BREAKPOINT),
    isDesktop1: screenWidth >= DESKTOP1_BREAKPOINT,
  };
};

// Return the ratio of width vs reference width of object in the design so that objects can scale withn the break points
// For example a button designed on a 400px wide screen to be 100px x 50px will show
// on a 450px screen as 112.5px x 56.25px
// on a 350px screen as 87.5px x 43.75px
export const getDesignRatio = (wd: ScaledSize) => {
  const screenWidth = wd.width;
  const { isMobile, isTablet } = getScreenType(wd);
  return isMobile
    ? (screenWidth / MOBILE_REFERENCE_WIDTH)
    : (isTablet ? (screenWidth / TABLET_REFERENCE_WIDTH) : (screenWidth / DESKTOP1_REFERENCE_WIDTH));
};

// TODO - to be determined!
// Return the ratio of fontsize relative vs reference width of design, so font can also scale within break points
export const getFontRatio = (wd: ScaledSize) => {
  const screenWidth = wd.width;
  const { isMobile, isTablet } = getScreenType(wd);
  return isMobile
    ? (screenWidth / MOBILE_FONTSIZE_REF)
    : (isTablet ? (screenWidth / TABLET_FONTSIZE_REF) : (screenWidth / DESKTOP1_FONTSIZE_REF));
}
