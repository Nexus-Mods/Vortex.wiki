This is for authors who have created a game extension for Vortex and want to upload it for others to enjoy.

The easiest way for users to find and install extensions is through Vortex's built-in Extensions dialog. To get listed there your extension needs to:

- Be packaged correctly (see below), including a valid `gameId` in `info.json`
- Follow [Semantic Versioning](https://semver.org/), with the `info.json` version exactly matching the version you set when uploading to Nexus Mods
- Be uploaded to [Nexus Mods](https://www.nexusmods.com/site) in the Modding Tools > Vortex Extensions category, with a single file under "Main Files"

Once it's uploaded, Vortex picks it up within 2 hours, as long as it's the only extension for that game or the most endorsed one. You don't need to raise a GitHub issue or wait for a review first.

### One extension per game

Vortex lists one extension per game. You can upload an extension for a game that already has one, but if there's more than one, Vortex shows the one with the most endorsements on Nexus Mods. The others won't appear in Vortex's Extensions dialog.

If you want to improve support for a game that already has an extension, contact its author or come and talk to us in #vortex-support on Discord.

### Periodic review

We review extensions periodically after they go live. We check packaging, mod installation and common issues, and look for code that could cause damage. If we find a problem we'll contact you with what needs to change. [How to test a game extension](How-to-test-a-game-extension) covers the most common problems we find, so it's worth reading before you upload.

## Package structure and specifications

Game extensions need to contain at least these files to work correctly within Vortex:

- `info.json`
- `gameart.png`
- `index.js`

Each file needs to contain certain information or be in a certain format.

### `info.json`

The main metadata file that Vortex uses. All fields are mandatory.

```json
{
    "name": "Starfield",
    "author": "Nexus Mods",
    "version": "0.6.7",
    "description": "Vortex Extension for Starfield",
    "gameId": 4187
}
```

- `name` - The name of the game, matching how it's displayed on Nexus Mods. Don't change it in future updates and never include the version number.
- `author` - Name of the author of this extension.
- `version` - Start at `0.1.0` and follow [Semantic Versioning](https://semver.org/). It must exactly match the version you set when uploading to Nexus Mods.
- `description` - Extra information displayed in the Extensions dialog in Vortex.
- `gameId` - The game's numerical Nexus Mods ID, for example `4187` for Starfield. New extensions must include it. If your extension was already in Vortex before this change, we've backfilled the ID for you, but add it to `info.json` next time you update. See [Finding your game's gameId](#finding-your-games-gameid) below.

#### Finding your game's `gameId`

**From the game page**

1. Go to your game's page on Nexus Mods, for example https://www.nexusmods.com/baldursgate3.
2. Right-click the game tile image next to the game's name and choose **Open image in new tab**.

   ![Right-click the game tile and choose Open image in new tab](images/image-8.png)

3. The number in the image URL is the `gameId`. For Baldur's Gate 3 the URL is `https://images.nexusmods.com/images/games/v2/3474/tile.jpg`, so the `gameId` is `3474`.

   ![The game ID is the number in the image URL](images/image-9.png)

**From the games list**

Nexus Mods publishes a list of every game on the site, with its ID, at https://data.nexusmods.com/file/nexus-data/games.json. You don't need an API key to read it.

1. Open https://data.nexusmods.com/file/nexus-data/games.json.
2. Press `Ctrl` + `F` and search for `"name":"` followed by your game's name exactly as it appears on Nexus Mods. For Starfield that's `"name":"Starfield"`.
3. The number directly before your match is the `gameId`. For Starfield you'll see `{"id":4187,"name":"Starfield"`, so the `gameId` is `4187`.

If you're comfortable with PowerShell, this does the same thing. Swap `starfield` for the part of your game's URL after `nexusmods.com/`:

```powershell
(Invoke-RestMethod https://data.nexusmods.com/file/nexus-data/games.json) | Where-Object domain_name -eq 'starfield' | Select-Object id, name
```

We're working on a better way to show game IDs on the site for developers. We'll update this page when it's live.

### `gameart.png`

The thumbnail image displayed within Vortex. The image should:

- Be optimised for a landscape 16:9 aspect ratio
- Be clearly visible on a dark page background
- Contain no text (Vortex overlays the game name automatically)

**File Specifications:**

| Specification | Requirement |
|--|--|
| Dimensions | 640 x 360 px |
| File Size (Max) | 1 MB |
| File Type | png |

You can find suitable images on sites like [SteamDB](https://steamdb.info/) or [SteamGridDB](https://www.steamgriddb.com/), or with a Google Images search. You may still need to crop and resize them to fit the criteria above. An online tool like [Photopea](https://www.photopea.com/) can help with that.

| Good | Bad |
|--|--|
| ![alt text](images/image-4.png) | ![ ](images/image-6.png)|

### `index.js`

The main code entry point of the extension. It will be different for every game.

## Prepare the Archive

Put the files above at the top level of the archive. If you include further assets or libraries (ones that aren't bundled into `index.js`), you can arrange them into subdirectories.

```bash
├── info.json *
├── gameart.png *
├── index.js *
├── assets
    ├── fancy.jpg
    ├── icon.svg

* mandatory
```

## Upload to Nexus

With the archive ready, upload it to Nexus Mods. See [How to upload an extension to Nexus](How-to-upload-an-extension-to-nexus).

Vortex picks up the extension within 2 hours of upload.

## Updating your extension

When you upload a new version, increment the version number and make sure it matches the `version` in `info.json`. Updates are picked up on the same 2-hour cycle.
