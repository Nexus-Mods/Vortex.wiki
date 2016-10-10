# Introduction

Extensions are a way for anyone who knows javascript to add features to NMM2. Extensions can add functions at many points (we call them contribution points) throughout the application using a clearly defined API but they can't (and shouldn't try to) manipulate the DOM directly.
Since extensions have their own release cycle own can be forked and extended separately, we the devs of NMM2 will also try to release features this way as much as possible.

*Note* We use the term "extension" and not "plugin" to avoid confusion with the plugins managed by NMM2 for Bethesda games. Please adhere to the terminology.

# Basic workings

Every Extension has to be shipped as a directory containing a index.js file that exports a single function as the default export, we will call this _init_ function. This function will receive a _context_ object as the sole parameter containing a set of attributes and functions that the plugin can then use to register itself for various contribution points.

**Note** Please be aware that the init function will be called multiple times with different contexts, as the actual initialization of extensions happens in multiple phases.
The order or count of calls are implementation details that may change at any time. Therefore the init function should be stateless, always acting the same way, independent of how often it was called or with what context. You must also not hold onto the context object, it may be a temporary object built for a specific phase of initialization.
You can however rely on all functions in the context object to be callable with the expected signature. They may however be dummies (no-ops) in some calls.
If you need to run stateful code during initialization use the _once_-function provided by the context.

## Example

This is the simplest hello world example:

    function init(context) {
        context.registerIcon('application-icons', 'tree', 'Greet', function () { alert('Hello World!'); });
    }

    exports.default = init;

To test this, save to a file called _index.js_ and put into a folder inside the extensions folder, then restart NMM2.
This uses the context-function _registerIcon_ to add an icon to the application-icons bar (upper left of the main window) with a tree as an icon and the title "Greet". When clicked it will display an alert. For details on _registerIcon_ and other contribution points, check the API below.

While this work fine and is easy to understand, you will find that official extensions use different syntax. For one, we use typescript instead of javascript and somewhat more modern syntax. This example would look like this:

    import { IExtensionContext } from '../NMM2/src/types/Extension';
    function init(context: IExtensionContext) {
        context.registerIcon('application-icons', 'tree', 'Greet', () => alert('Hello World!'););
    }

    export default init;

So this isn't a lot different in this simple example. Main differences are:
* we import an interface from NMM2 source code and declare that as the type of the function parameter
* the lambda declaration is different (_() => {}_ instead of function _() {}_). This is the more modern notation introduced in javascript standard ES6. There are differences regarding the _this_ variable inside the lambda but going into that here would be going too far.
* this code has to be put into a file called _index.ts_ and then compiled to javascript using the _tsc_ compiler. This generates an index.js file you can use like before.

Why would you do this? Besides slightly more pleasant looking code the primary advantage is that during compilation, _tsc_ will check type errors. If for example you have a typo and wrote _registerIcn_ or if you missed a parameter then tsc will let you know immediately.
When using js directly, such errors will only be caught when starting NMM2 with the extension installed and even then you will probably only notice your extension isn't loaded and would have to search the log for a log message.

# API

Your entry point to the API is always the context object passed into the init function. You can always get the most up-to-date declaration of that object by looking at the IExtensionContext interface found in _src/types/Extension.ts_. There you will also find further associated interfaces.

Currently the Context object exposes these attributes:
* _registerSettings(title: string, element: React.ComponentClass<any>)_ - Adds a tab/page to the Settings dialog. _title_ will be used as the button or tab label, element is the widget contained in the page and you have full control over it.
* _registerIcon(group: string, icon: string, title: string, action: () => void)_ - Adds an icon to one of the icon bars in the application. _group_ decides which bar is used (see below). Please note that if this is not valid, your icon will just not show. _icon_ is an identifier for the icon to use. Currently only fontawesome icons (http://fontawesome.io/cheatsheet/) are valid (without _fa-_ prefix). _title_ is the title of the icon and may be displayed as part of the icon or as a tooltip. _action_ is called when trhe icon is clicked. It will be called without parameters and a return value is ignored.
* _registerReducer(path: string[], reducer: Function)_ - Adds a reduce function to the data store. This is further explained below.
* _once(callback: () => void)_ - Adds a callback that will be called once upon startup, immediately after the application state has been restored from disc. Please note that you can *not* call any of the register functions in _once_ - or to be more precise: They wouldn't do anything at that point. All registration of your plugin with the main application has to happen directly inside _init_, the _once_-function is there to set up the internal state and callbacks for your extension if you need it.

Icon Bars:
* _application-icons_: icons to start either an external or internal tool.
* _help-icons_: icons intended to provide in-application help to the user (tutorials, documentation, ...)

Please note that Extensions can themselves introduce register-functions to be extended so you get extensions for extensions.
With those register functions you can not assume they exist in the context object so you have to test them to not be _undefined_ before calling.

# Reduce functions

NMM2 uses a single, big, nested object to store all its application state. Parts of it are automatically persisted and restored when the application is started, others are volatile and only valid within one session.
This whole state can be read by any extension and if the extension is written right it will automatically react to all changes to the state (explaining how this works goes beyond the scope of this document but google _react_ and _redux_, those are the technologies we use. Check out existing extensions to see how the state can be accessed).
For this to work you can't and absolutely *must not* change the state directly. Instead you dispatch actions that describe the change that should happen. A reducer is the counterpart to an action: it asynchronously receives the action and then updates the store in such a way that all interested components are updated.
You can dispatch any action defined in NMM2 without worrying about how the reducer works, but if you want to store your own data in the store you have to declare actions and reducers yourself.
You don't have to register the actions with NMM2, your extension is the only place where they get called, but the reducers are "integrated" into the store at setup so the core application needs to know about them.

# Examples

NMM2 contains what we call "static" extensions. These are bundled with the application, integrated into the release cycle and can't be disabled but they use the same API as an extension (init-function) so you can use them as examples for writing "real" extensions.
See _NMM2/src/extensions_.

# Complex Extensions

When you write your extension you should have an eye on NMM2s dependencies in _app/package.json_. These are packages that NMM2 will be bundled with so you can use them without any problems And you should try, as far as possible, to limit yourself to these packages.
You may however end up in the situation that these packages are just not enough. The extension mechanism in NMM2 doesn't allow you to introduce new node_modules so what you have to do is to _bundle_ your extension. You can use a tool like webpack or browserify that bundle up an application and all its dependencies into a single javascript file.
In this process you can leave out dependencies shipping with NMM2 (everything in _app/package.json_ as well as node/electron modules).
We will provide a minimal sample extension set up to bundle using webpack.

Here is an incomplete list of libraries you can rely on to exist:
* all bundled Node.JS libraries: https://nodejs.org/api/
* all electron libraries: https://github.com/electron/electron/tree/master/docs/api - Do note however that all extension code will be run in a renderer process so for main-process apis like _app_ you have to use the _remote_ object.
* react-bootstrap: https://react-bootstrap.github.io/components.html
* bluebird: http://bluebirdjs.com/docs/api-reference.html

For the full list, please consult app/package.json in the NMM2 repository.