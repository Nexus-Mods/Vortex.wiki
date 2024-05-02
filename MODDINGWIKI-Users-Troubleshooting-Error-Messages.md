## Error Messages
Vortex helps you identify and address issues with your mod/plugin list by notifying you in various ways. This article covers some of the most frequent error messages and notifications Vortex displays, what they mean, and how to address them.

## Cyclic Rules Error (Plugins)
![alt text](images/moddingwiki/image-114.png)

This indicates that one or several of your custom plugin rules are contradictory. For instance, if you set plugin A to load after plugin B and plugin B to load after plugin A, the two rules contradict each other and Vortex will be unable to sort your plugin list and instead put out the error message “Plugins not sorted because of cyclic rules”. This can also be caused by cyclic rules regarding plugin master/slave relationships.

![alt text](images/moddingwiki/image-115.png)

Note: This is an example of two cyclic rules that will prompt Vortex to output an error message. Alternatively, group-specific rules can be the cause as well. In general, LOOT utilises elaborate rules to ensure a conflict-free setup and will at times even ignore conflicting group rules to achieve that end. However, at times LOOT will be unable to do that resulting in the same "cyclic rules" error. As the internal LOOT sorting system Vortex employs is free of cyclic rules, this only occurs with rules you set up yourself. If you click on “More” you will be provided with more information as to which plugins are affected by cyclic rules to help you resolve the issue.

![alt text](images/moddingwiki/image-116.png)

To resolve the error, remove the rules causing a cyclic interaction and prompt Vortex to sort your plugins again by clicking "Sort now" in the plugins toolbar.

## Cyclic Rules Error (Mods)

![alt text](images/moddingwiki/image-117.png)

Similar to contradictory rules regarding plugins prompting an error message, the above is displayed when one or several mod specific rules are contradictory (such as but not limited to "Mod A must load before mod B, and mod B must load before mod A). Clicking on "Show" will reveal more information about the mods involved in the cyclic interaction:

![alt text](images/moddingwiki/image-118.png)

Clicking on the hyperlinked mods (in our case that would be UIExtensions and AddItemMenuSE) will bring up the "Cycle" dialogue, visualising the cyclic rule interaction between the two mods:

![alt text](images/moddingwiki/image-119.png)

Clicking the connection between the two mods once will remove one of the rules causing the cyclic interaction. Close both dialogues to return to your mod list once you have removed the rule(s) causing the error.

![alt text](images/moddingwiki/image-120.png)

Note: Don't forget to deploy your mods for the updated rules to take effect.


## Failure to set Game Mode

![alt text](images/moddingwiki/image-121.png)

Vortex will output this error message when it is unable to activate a certain game mode i.e. on switching managed games. This can occur if you disable a game-specific extension while the given game is "active".


## Missing Masters

![alt text](images/moddingwiki/image-122.png)

This error message indicates that one or several of your enabled plugins are missing a master file. In other words, one or more enabled plugins are unable to find one or several other plugins that they depend on.

A plugin missing a master is also highlighted by the bell icon in the flags column in your plugin list:

![alt text](images/moddingwiki/image-123.png)

Click on "More" in the error message to receive more information:

![alt text](images/moddingwiki/image-124.png)

In the example above Hunterborn-Skytest Patch.esp depends on Hunterborn.esp as well as SkyTEST-RealisticAnimals&Predators.esp. As Hunterborn.esp is disabled in our plugin list, Hunterborn-Skytest Patch.esp is unable to find it, resulting in the missing masters error. To resolve this issue, enable the master file, in our case Hunterborn.esp.


## FNIS not installed
![alt text](images/moddingwiki/image-125.png)

This error message occurs if you have enabled the setting to automatically run FNIS on mod deployment, while not having FNIS installed.

![alt text](images/moddingwiki/image-126.png)

To remedy this fact, either turn the automation setting off, or download and install FNIS (Skyrim Classic version, Skyrim Special Edition version) and enable its corresponding plugin.

> [!NOTE]
> Please note that for many animation mods, [Nemesis Unlimited Behavior Engine](https://www.nexusmods.com/skyrimspecialedition/mods/60033) has replaced FNIS and is recommended for use.

## Loose files may not get loaded

![alt text](images/moddingwiki/image-127.png)

When managing a Bethesda title (The Elder Scrolls, and Fallout series) that utilises BSA or BA2 archives, Vortex will inform you of a quirk in the game engine that prevents loose files (unpacked mod files) from being loaded.

![alt text](images/moddingwiki/image-128.png)

To remedy this fact, simply allow Vortex to change the filetime on the vanilla BSA files by clicking "Fix" on the notification. There is no drawback to this, and it is therefore highly suggested that users allow this fix.

## Failed to run tool
![alt text](images/moddingwiki/image-129.png)

Vortex outputs this error when it e.g. cannot find a tool's executable.

![alt text](images/moddingwiki/image-130.png)

To address this issue, simply point Vortex to the tool's location. Consult: [How do I add a tool to Vortex?](https://modding.wiki/en/vortex/users/Frequently-Asked-Questions#how-do-i-add-a-tool-to-vortex)

## Rate Limit Exceeded
![alt text](images/moddingwiki/image-131.png)

This message appears when starting Vortex v0.17+ and your API rates have exceeded the allowed number for a given period.

This is not an error, it is information from the Nexus Mods API. At the time of writing, each user is allowed 2500 requests per day or 100 requests per hour. The current rates will be published on our [API documentation page](https://app.swaggerhub.com/apis-docs/NexusMods/nexus-mods_public_api_params_in_form_data/1.0#/).

If a user hits the daily cap (2500) it will reset 24 hours from the time the first request was sent that day. While these are exhausted, you can use 100 additional requests that reset each hour. This means you can still use our services but at a much slower rate.

In the event you see this error frequently, you may want to post on our [support forums](https://forums.nexusmods.com/index.php?/forum/4306-vortex-support/) for advice on what may be causing so many requests sent from your account.