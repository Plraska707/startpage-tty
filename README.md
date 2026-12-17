# Startpage-TTY

Originally going to be a terminal-inspired startpage, now just something that suits my needs.

![Preview](public/preview.png)

## Customization

All customization is done through the `src/data/data.json` file.

| Field             | Type    | Purpose                           | Default Value  |
| :---------------- | :------ | :-------------------------------- | :------------- |
| `twelveHourClock` | Boolean | 12-Hour Clock Format              | `false`        |
| `showSeconds`     | Boolean | Whether to show seconds           | `false`        |
| `theme`           | String  | Theme to use (more on this later) | `gruvbox-dark` |
| `collections`     | List    | Collection of links               | See Below      |

### Collections

Collections are lists of links stored in the `collections` field in the following format.

```json
{
  "name": "Social",
  "links": [
    { "name": "Instagram", "link": "https://instagram.com" },
    { "name": "Reddit", "link": "https://reddit.com" },
    { "name": "Twitter", "link": "https://twitter.com" }
  ]
}
```

### Custom Image

Simply replace `src/assets/art.jpg` with your own image!

## Themes

The following themes are available as of now -

| Name                                                | Property               |
| :-------------------------------------------------- | :--------------------- |
| [Gruvbox Dark](https://github.com/morhetz/gruvbox)  | `gruvbox-dark`         |
| [Gruvbox Light](https://github.com/morhetz/gruvbox) | `gruvbox-light`        |
| [Catppuccin Latte](https://catppuccin.com/)         | `catppuccin-latte`     |
| [Catppuccin Frappe](https://catppuccin.com/)        | `catppuccin-frappe`    |
| [Catppuccin Macchiato](https://catppuccin.com/)     | `catppuccin-macchiato` |
| [Catppuccin Mocha](https://catppuccin.com/)         | `catppuccin-mocha`     |
| [Nord Dark](https://www.nordtheme.com/)             | `nord-dark`            |
| [Nord Light](https://www.nordtheme.com/)            | `nord-light`           |

### Adding a Theme

All themes are stored in `src/data/themes.json` in the following format.

```json
{
  "name": "gruvbox-dark", // Name of Theme
  "colors": [
    "#282828", // Background Color
    "#ebdbb2", // Foreground Color
    "#bdae93", // Color for Muted Text
    "#fb4934" // Red Color
  ]
}
```

If you want to get your theme added into the official repository, just make a pull request!

## Contributing

There are no environment variables and no extra configuration. Simply fork the repository, clone it and run these commands.

```sh
bun install
bun run dev
```

This will set up a local development server on `http://localhost:5173`.

### Tech Stack

This project was made with React, Tailwind, Vite and Bun.
