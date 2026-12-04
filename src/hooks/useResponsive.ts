import { useWindowDimensions } from 'react-native';

// Works out the layout sizes from the current window width.
// It updates automatically when the phone rotates or the browser is resized.
export default function useResponsive() {
  const { width } = useWindowDimensions();

  // Tablets and desktops start at 768px wide
  const isTablet = width >= 768;

  // Keep content in a centred column on big screens
  const contentWidth = Math.min(width, 1200);

  // Side padding, and how many columns the shopping list uses
  const pad = isTablet ? 32 : 20;
  const columns = isTablet ? 2 : 1;
  const gap = 12;

  // Width of one list item, so items line up evenly in each column
  const itemWidth = Math.floor((contentWidth - pad * 2 - gap * (columns - 1)) / columns);

  return { isTablet, contentWidth, pad, columns, gap, itemWidth };
}
