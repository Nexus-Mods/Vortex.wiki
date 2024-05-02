## Downloading and Installing Vortex

To get the most out of Vortex we recommend you [create a free Nexus Mods account](https://users.nexusmods.com/register), this will allow you to download and manage mods for supported games.

You can find Vortex by visiting the [download page](https://www.nexusmods.com/site/mods/1?tab=files) at the Nexus Mods website. Here you'll be offer two slightly different builds, the one-click installer and the custom installer.

![alt text](images/moddingwiki/image-5.png)

Vortex itself takes up very little space on your hard drive, so we generally recommend the one-click installer. All the "heavy" parts of your mod management experience can be redirect to external drives if space on your `C:\` is limited. 

To download your preferred version, click the "Manual Download" button below it. After downloading the file, simply run the EXE from your downloads folder. If you do choose the custom installer, you'll be prompted to select an installation location for Vortex. Make sure this is somewhere your user account has write access to. 

Vortex will open automatically once it is ready to use. 

> [!NOTE]
> If you do not wish to create a Nexus Mods account, Vortex can also be downloaded from [GitHub](https://github.com/Nexus-Mods/Vortex). 

## Logging in with my Nexus Mods account

You can start using Vortex without logging in. Vortex will be able to detected your installed games without an account.

If you are planning to use mods from Nexus Mods, you can log in by clicking the "Log In or Register" button at the top of the toolbar or by clicking the blank avatar in the top-right of the screen. 

![alt text](images/moddingwiki/image-3.png)

In the window that appears click the "Log In On Website" button to open the authorisation page. 

![alt text](images/moddingwiki/image-4.png)

Sometimes Vortex will be unable to connect to the authorisation service and will present a fallback. If you are seeing error and you're not sure how to fix them, please see the [Troubleshooting Guide](/en/vortex/users/troubleshooting#login-issues).

## How to detect my games

> [!NOTE]
> It is recommended that you run the games you want to mod at least once before trying to manage them with Vortex.

Many of your installed games can be detected automatically by Vortex. This process uses the application IDs from the most popular game stores to determine where the games are installed. 

To see which games have been detected, head to the Games view from the navigation on the left of the app. Here you will find a full list of the games available in Vortex. Scroll down the list (or use the search) to find specific games. 

![vortex-game-tile-states.jpg](/vortex/vortex-game-tile-states.jpg)

Game tiles that display in colour (as shown on the right above) have been automatically detected. Clicking on these tiles will setup of the game for modding inside Vortex. 

If your game is shown in greyscale (on the left above) this means that either Vortex couldn't find it or the game requires a third party extension to be downloaded before it can be managed. Clicking on the tile will instruct you how to proceed.

### Adding your game manually 

If you have the game installed but Vortex couldn't find it, you can quickly add the game by telling Vortex which folder it is installed to. 

Clicking on the tile will inform you that you need to set the game folder manually and open a file selector dialog. Simply navigate to the install folder for you game and choose "Select folder". Ensure that you are targetting the top level folder if the game executable can be found inside a subfolder. eg. if the game executable is found at `C:\Games\Steam\steamapps\common\Jedi Fallen Order\SwGame\Binaries\Win64\starwarsjedifallenorder.exe` you will need to point Vortex to `C:\Games\Steam\steamapps\common\Jedi Fallen Order\`.

If you get an error when selecting the folder, it means there are files missing that Vortex expects to find. This may indicate you have selected the wrong folder or you need to start up the game at least once first. If you feel this error is incorrect, please [send feedback](/en/vortex/feedback) to our team, including your game installation path.  


## Which games can I mod with Vortex? 

Vortex supports around 200 different games "out of the box", with many more available as community extensions. A full list is available on the [Vortex Info Page](https://www.nexusmods.com/about/vortex/?) under "Supported Games". 

## How do I change my download location?

By default, Vortex will use a folder inside AppData on `C:\` to house all your modding files and data. If you have limited space on your main hard drive, you can easily relocate your downloads folder anywhere else on your PC.

> [!WARNING]
> Make sure you only ever move your download or staging folders inside the Vortex UI. Moving them externally can cause data loss.

Head to your "Settings" (in the left navigation menu) and select the "Download". Update the "Download Folder" setting to your chosen path and click "Apply". If you already have mods downloaded, this can take several minutes to process. 

## Helpful tutorials

- [How Vortex works](/en/vortex/users/how-it-works)
- [Games view](/en/vortex/users/ui/games)
- [Settings view](/en/vortex/users/ui/settings)
- [Tips and tricks](/en/vortex/users/tips)
