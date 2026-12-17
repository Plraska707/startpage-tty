import plugin from "tailwindcss/plugin";
import Themes from "./themes.json";
import Data from "./data.json";

export default plugin(({ addBase }) => {
  let currentThemeIndex = Themes.findIndex(
    (theme) => theme.name === Data.theme,
  );

  if (currentThemeIndex === -1) {
    currentThemeIndex = 0;
  }

  addBase({
    ":root": {
      "--background": Themes[currentThemeIndex].colors[0],
      "--foreground": Themes[currentThemeIndex].colors[1],
      "--muted": Themes[currentThemeIndex].colors[2],
      "--fg-red": Themes[currentThemeIndex].colors[3],
    },
  });
});
