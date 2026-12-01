export interface ReleaseHighlight {
  version: string;
  date: string;
  highlights: string[];
}

export const releaseHighlights: ReleaseHighlight[] = [
  {
    version: "2026-12-01",
    date: "December 1, 2026",
    highlights: [
      "📱 Action buttons now wrap to two columns in narrow popovers so labels no longer overflow on mobile",
      "🖥️ Layout is unchanged at 500px and wider popovers",
    ]
  },
  {
    version: "2026-09-02",
    date: "September 2, 2026",
    highlights: [
      "📐 Adjustable popover width - Choose from 4 presets in the Settings tab, applies instantly and is remembered",
      "📉 Reduced default popover width from 800px to 500px so more of your battlemap stays visible",
    ]
  },
  {
    version: "2026-07-20",
    date: "July 20, 2026",
    highlights: [
      "🔢 Natural sorting for numbered locations (e.g., 1, 2, 10 instead of 1, 10, 2) without needing leading zeros",
      "📝 Fixed Markdown bullet points and numbered lists styling issues",
    ]
  },
  {
    version: "2026-07-11",
    date: "July 11, 2026",
    highlights: [
      "⚙️ New GM setting to show Player Information directly in the GM location key list",
      "👀 Player Information now appears beneath the primary details section when the setting is enabled"
    ]
  },
  {
    version: "2026-06-16",
    date: "June 16, 2026",
    highlights: [
      "💾 Persisted What's New modal - Dismissing the changelog now correctly saves your preferences across sessions",
      "🔄 Smarter version checks - Changelog only appears again when a new update is released"
    ]
  },
  {
    version: "2026-04-20",
    date: "April 20, 2026",
    highlights: [
      "✏️ GM toggle to allow/prevent players from editing Player Information",
      "🔒 Toggle is disabled when a location isn't visible to players",
      "⚙️ Also configurable from the location key edit form",
    ]
  },
  {
    version: "2026-02-04",
    date: "February 4, 2026",
    highlights: [
      "🎨 New customizable color themes - Choose from 4 beautiful palettes",
      "⚡ 94% smaller CSS bundle for faster loading",
      "🚀 48% fewer modules for improved performance",
      "🎯 Enhanced button visibility and interaction design",
      "🌙 Better dark mode support with improved contrast"
    ]
  },
  {
    version: "2024-08-25",
    date: "August 25, 2024",
    highlights: [
      "👥 Player visibility feature - Share location info with players",
      "📝 Custom player information field with Markdown support",
      "👁️ Toggle visibility via context menu, edit form, or buttons",
      "🎮 Dedicated player interface for shared locations"
    ]
  }
];

export const changelogUrl = "https://github.com/alvarocavalcanti/map-location-keys/blob/main/RELEASE-NOTES.md";
