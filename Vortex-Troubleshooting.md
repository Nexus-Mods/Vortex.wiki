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

* Download [Vortex 1.7.8](https://www.nexusmods.com/Core/Libs/Common/Widgets/DownloadPopUp?id=1937&game_id=2295).
* Temporarily disable the internet connection to your PC - Important: Failing to do this will cause Vortex to auto-update to the latest version.
* Install Vortex 1.7.8 over the top of the current version.
* Start Vortex, ignoring any warnings about downgrading.
* Open "Settings > Vortex > Update" and select "No automatic update".
* Restore the internet connection to your PC and restart Vortex.

> [!IMPORTANT]  
> We cannot provide support for using on an outdated version of Vortex. If you encounter an issue it may have already been addressed in the latest release.

## Plugins Section not showing (Bethesda games)

The Plugins tab only appears for supported games: Skyrim, Skyrim SE, Fallout 3/New Vegas/4, Oblivion, Morrowind, Enderal, Nehrim. If you are managing a different game, it is not expected to appear.

Vortex may load up but will not feature a "Plugins" tab in the left navigation. This usually means the extension controlling the load order failed to initialise. You can verify this by going to "Extensions" click "Show Bundled" at the top of the page and search for "Gamebyro Plugin Management" it will either say "Failed" or "Disabled" next to it.

To resolve it take the following steps:

* If the status is "Disabled" try enabling it and restarting the Vortex.
* Close Vortex, download and install the latest Visual C++ Redistributable x64 from [Microsoft](https://support.microsoft.com/en-us/help/2977003/the-latest-supported-visual-c-downloads).
* Restart Vortex.
* If the problem persists, it's likely that a security application on your PC is preventing Vortex from loading the module correctly.

## Microsoft .NET - Check Failed (Vortex 1.6.7+)

In Vortex 1.6.0 and above, the user must have .NET 6.0.0 or higher installed for the app to work correctly. If .NET is missing or incorrectly configured, Vortex will present a pop-up offering to download and install the framework to fix the problem automatically.

![dotnetvortex](https://github.com/Nexus-Mods/Vortex/assets/26166085/4a9b69d0-0686-40e5-b5f7-6db2533ff645)
![dotnetvortex2](https://github.com/Nexus-Mods/Vortex/assets/26166085/3abdaee0-ca54-40cf-acf7-cd4a757a2498)

In the event that this automated solution doesn't work, it means that something in the user's configuration has been modified from the expected defaults and manual intervention is required. 

### What is .NET 6?

.NET 6 is framework created by Microsoft which provides applications with libraries it can usee to interact with the operating system. [Learn more...](https://dotnet.microsoft.com/en-us/learn/dotnet/what-is-dotnet)

### How can I download .NET?
If Vortex is unable to download and install the .NET, it can be fetched manually from the link below.

https://aka.ms/dotnet/6.0/windowsdesktop-runtime-win-x64.exe

You can also select the latest "Desktop Runtime" from [this page](https://dotnet.microsoft.com/en-us/download/dotnet/6.0).

### Fixing Program Files permissions

> [!WARNING] 
> With default settings on a clean install of Windows these permissions would already be set correctly. This issue can only occur by modifying these defaults in some way.

> [!NOTE]  
> This section is particularly relevant if the Program Files folder has been moved from the default location on `C:\`. 

The most common reason for Vortex to be unable to detect a .NET installation is incorrect permissions on the Program Files folder in Windows. This may occur when upgrading from Windows 7 to 10/11 or can be result of users altering folder permissions manually.

In order for Vortex to use .NET in a secure sandbox it must have permissions set up for two special Windows accounts - "ALL APPLICATION PACKAGES" and "ALL RESTRICTED APPLICATION PACKAGES". (The exact names will vary by your system language.)

These permissions can be fixed by following the steps below:

1. Open the Start menu and type "cmd". This should show "Command Prompt" as a result. 
2. Right-click on "Command Prompt" and select "Run as administrator". 
3. Paste the command `icacls.exe "c:\Program Files" /grant "*S-1-15-2-1:(oi)(ci)(rx)"` into the command line - replacing the path to Program Files with the actual location on your PC - and press enter.
4. Paste the command `icacls.exe "c:\Program Files" /grant "*S-1-15-2-2:(oi)(ci)(rx)"` - replacing the path to Program Files with the actual location on your PC - and press enter.
5. Close the command prompt. 

> [!NOTE]
> If this does not resolve the issue, try repeating the steps above but replace the Program Files path with the dotnet folder e.g. c:\Program Files\dotnet. 

### What do these commands do?
These commands use a Windows feature called 
[icacls](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/icacls) to set the permissions against the Program Files folder. 
- `S-1-15-2-1` and `S-1-15-2-2` are internal IDs that Windows uses to represent the special accounts "ALL APPLICATION PACKAGES" and "ALL RESTRICTED APPLICATION PACKAGES". 
- `io` means "Object Inheritance" and `ci` mean "Container Inheritance" meaning you're granting the permission to Program Files and any subfolders it contains. 
- `rx` means "Read, Execute" which are the two permissions required for Vortex to see the files exist (read) and run the .NET code (execute). 

### Further troubleshooting
If you're still having problems with this issue please check out the support options below:
- [Support forum thread](https://forums.nexusmods.com/index.php?/topic/11865088-microsoft-net-check-failed-vortex-167/)
- [Discord server](https://discord.gg/NexusMods)
- [Create a support thread](https://forums.nexusmods.com/index.php?app=forums&module=post&section=post&do=new_post&f=4306)

### Insecure workaround
> [!WARNING]
> This should be considered a last resort solution. Following these instructions may open up your PC to malicious applications.

In the event a user has followed all instructions above and still has the message in Vortex prompting them to install .NET, the requirement can be disabled entirely in the Vortex settings. 

Under Settings > Workarounds > Installer Sandbox, there is an option to disable this feature. This will prevent further .NET 6 prompts but is not recommended. 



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