This thread will list the common issues along with the solutions/workarounds. These problems are most often not a fault with Vortex but represent common configuration errors.

* [Vortex 1.8+ on Windows 7/8/8.1](https://github.com/Nexus-Mods/Vortex/wiki/Vortex-Troubleshooting#vortex-18-on-windows-7881)
* [The procedure entry point DiscardVirtualMemory could not be located in the dynamic link library KERNAL32.dll](https://forums.nexusmods.com/index.php?/topic/12891273-common-solutions-megathread/&do=findComment&comment=124189833)
* [Microsoft .NET - Check Failed (Vortex 1.6.7+)](https://forums.nexusmods.com/index.php?/topic/12891273-common-solutions-megathread/&do=findComment&comment=124190193)
* [Plugins Section not showing (Bethesda games)](https://forums.nexusmods.com/index.php?/topic/12891273-common-solutions-megathread/&do=findComment&comment=124189977)
* [Vortex is only showing a white screen](https://forums.nexusmods.com/index.php?/topic/12891273-common-solutions-megathread/&do=findComment&comment=124190298)
* [Extension failed to load](https://forums.nexusmods.com/index.php?/topic/12891273-common-solutions-megathread/&do=findComment&comment=125212812)
* [Startup failed - Vortex is already running](https://forums.nexusmods.com/index.php?/topic/12891273-common-solutions-megathread/&do=findComment&comment=125689722)
* [Error 401 (Vortex 1.9+)](https://forums.nexusmods.com/index.php?/topic/12891273-common-solutions-megathread/&do=findComment&comment=127008210)

## Vortex 1.8+ on Windows 7/8/8.1

Users on Windows 7/8/8.1 will receive the following error on start-up.

The procedure entry point DiscardVirtualMemory could not be located in the dynamic link library KERNAL32.dll
As of version 1.8, Vortex is no longer compatible with older versions of Windows. We recommend updating to Windows 10 or 11 where possible, but for users who cannot do that the steps below will allow them to continue modding on the last version of the app which supports their version of Windows.

 

Download the [Vortex 1.7.8 installer](https://www.nexusmods.com/Core/Libs/Common/Widgets/DownloadPopUp?id=1937&game_id=2295). (Custom location version [here](https://www.nexusmods.com/Core/Libs/Common/Widgets/DownloadPopUp?id=1938&game_id=2295)).
Temporarily disable the internet connection to your PC - Important: Failing to do this will cause Vortex to auto-update to the latest version.
Install Vortex 1.7.8 over the top of the current version.
Start Vortex, ignoring any warnings about downgrading.
Open "Settings -> Vortex -> Update" and select "No automatic update".
Restore the internet connection to your PC and restart Vortex.
Please note we cannot provide support for using on an outdated version of Vortex. If you encounter an issue it may have already been addressed in the latest release.

## Plugins Section not showing (Bethesda games)

 

The Plugins tab only appears for supported games: Skyrim, Skyrim SE, Fallout 3/New Vegas/4, Oblivion, Morrowind, Enderal, Nehrim. If you are managing a different game, it is not expected to appear.

 

Vortex may load up but will not feature a "Plugins" tab in the left navigation. This usually means the extension controlling the load order failed to initialise. You can verify this by going to "Extensions" click "Show Bundled" at the top of the page and search for "Gamebyro Plugin Management" it will either say "Failed" or "Disabled" next to it.

 

To resolve it take the following steps:

 

If the status is "Disabled" try enabling it and restarting the Vortex.
Close Vortex, reinstall the latest Visual C++ Redistributable from [here](https://support.microsoft.com/en-us/help/2977003/the-latest-supported-visual-c-downloads). (x64 version)
Restart Vortex.
If the problem persists, it's likely that a security application on your PC is preventing Vortex from loading the module correctly.

## Microsoft .NET - Check Failed (Vortex 1.6.7+)


dotnetvortex.pngdotnetvortex2.png


From Vortex 1.6.7 and onwards users are required to have a working installation of .NET 6. If you are seeing either of the errors above, please follow the steps in the article below:


Solution: https://modding.wiki/en/vortex/users/dotnet

## Vortex is only showing a white screen

 

If you have encountered a crash where Vortex turns into a white box and restarts, please see the thread below:
 

https://forums.nexusmods.com/index.php?/topic/7151166-whitescreen-reasons/page-1

## Extension failed to load

 

sSshdNh.png

 

535B2sP.png

 

If you have encountered either of the issues above, please see the solution [here](https://forums.nexusmods.com/index.php?/topic/12891273-common-solutions-megathread/&do=findComment&comment=124189977).

## Startup failed - Vortex is already running

bLC6FCq.png
If you have encountered the issue above and you cannot see any running instance of Vortex anywhere in the Task Manager, please try the steps below.
Restart your PC - verify that the issue still occurs after a full restart of Windows.
Double-check Task Manager (the following step can cause damage to your modded setup if done incorrectly!)
Head to the "%appdata%\Vortex\state.v2" folder and delete the file called "LOCK".
Restart your PC.
Start Vortex again.
This issue is often caused by some kind of application on the user's machine preventing Vortex from properly deleting the "LOCK" file when it shuts down.

## Error 401 - Vortex 1.9+

vD4qu54.png



If you have encountered the issue above it usually occurs in Vortex 1.9+ when you've left the application idle for more than 6 hours. The solution is quite simple.

Log out and back into Vortex and retry.
If step 1 fails, try restarting Vortex.
If neither of these options work, there may be a different problem such as the mod you're trying to download has been removed or your local security software is causing errors.
This issue is caused by the recent switch to OAuth having an expiry time of 6 hours and some parts of the Vortex application do not currently refresh your session before making a request. A fix for this will be available in a future release.