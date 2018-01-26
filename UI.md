# UI

Vortex uses the react library (https://reactjs.org/) for its user interface, you will have to learn a bit about it to do anything useful with Vortex Extensions.
Fortunately there is plenty of tutorials and documentation on the Internet, so the following will focus on how it plays together with Vortex.

## Example

index.js
```JavaScript
const APIView = require('./APIView').default;

function init(context) {
  context.registerMainPage('filter', 'API', APIView, {
    group: 'support',
    props: () => ({ api: context.api }),
  });

  return true;
}

exports.default = init;
```

Not much new here. Instead of registerAction to add a button to the ui we use registerMainPage to add a whole page, which will show up as a button on the left navbar. _filter_ is the icon we use, _API_ the label.
_APIView_ is a custom react component that will be doing the rendering (see below). _group: 'support'_ specifies where on the navbar (if at all) the button will show up (the navbar is split into groups, from top to bottom they are 'dashboard', 'global', 'per-game' and 'support') and finally _props_ specifies parameters that get passed to the react component, in this case we pass in the api so the component can do something with it.
(This isn't actually necessary as you will see later but this example is pretty contrived anyway).

APIView.js
```
const React = require('react');
const { ListGroup, ListGroupItem, Panel } = require('react-bootstrap');
const { MainPage } = require('vortex-api');

class APIView extends React.Component {
  render() {
    const { api } = this.props;
    return React.createElement(MainPage, null,
      React.createElement(MainPage.Body, null, 
        React.createElement(Panel, null,
          React.createElement(Panel.Body, null,
           React.createElement(ListGroup, null,
            Object.keys(api).map((name, idx) =>
              React.createElement(ListGroupItem, { key: idx }, name)
      ))))));
  }
}

exports.default = APIView;
```

Now this looks a lot more "interesting".
First of all, we import a couple of modules, _react_ is essentially what we use to create an html page from javascript, _react-bootstrap_ is a helper library to use the famous bootstrap css framework from react and then vortex-api.

At this point you may be wondering
- "what modules can I import anyway?": Good question. You can import any module that Vortex uses as well without problem. There will be a list in the reference. You can use other modules as well but then it would be best you used webpack to create a single-file bundle for distribution (See later example)
- "what is this vortex-api and how is it different from the api object we got in context?": These are really two separate things, I'm just not too creative with names. The context.api object is a stateful object that you use to communicate with vortex whereas vortex-api is more a library of stateless convenience functionality. There shouldn't be anything in vortex-api you _need_ to write an extension.

## React

Ok, further down we declare a class which is our react component with a single function _render_. This function will be called automatically by react once initially and then whenever react thinks the parameters of the component have changed and thus require a redraw.
**This is important: React components update automatically when its props change but only if react is aware of the change! If you find a UI component doesn't update, this is the reason.**
What this render function does is create a subtree that gets inserted into the DOM.
The example generates html classes like this (simplified):

```HTML
<div class="main-page">
  <div class="main-page-body">
    <div class="panel">
      <div class="panel-body">
        <ul class="list-group">
          <li class="list-group-item">showErrorNotification</li>
          ...
        </ul>
      </div>
    </div>
  </div>
</div>
```

So _React.createElement(MainPage, ..._ generates a div with class _main-page_, nothing too scary.
The real magic happens behind the scenes in that React will automagically update subtrees like these as properties change without touching the parts of the DOM that didn't change.

## Functional Programming

So React generates a bunch of divs and a list for us, that just leaves one last bit of code to look at:
`Object.keys(api).map((name, idx) => React.createElement(ListGroupItem, { key: idx }, name)`

If you have been working with javascript before this is hopefully not too strange:
_Object.keys(api)_ retrieves a list of all the attributes in the api object. Since that object contains only functions, this is a list of the functions the api exposes.
_list.map()_ passes each element of a list through a function and generates a new list of the return values (the resulting list has the same length as the original).
_(args) => {}_ is the modern lambda syntax in javascript. If you're used to _function() {}_ the main difference is that the arrow function (new syntax) doesn't have its own "this" and instead binds the one from the outer context which is almost always what you want.

So what this line does is take all the functions from the api and generate a "ListGroupItem" (aka "li") for each.

## JSX

If you're like me, those nested React.createElement calls look rather nasty. React introduces a sligthly extended js file format that lets you write code like that in a more readable way:

```JSX
class APIView extends React.Component {
  render() {
    const { api } = this.props;
    return (
      <MainPage>
        <MainPage.Body>
          <Panel>
            <Panel.Body>
              <ListGroup>
                {Object.keys(api).map((name, idx) => <ListGroupItem key={idx}>{name}</ListGroupItem>)}
              </ListGroup>
             </Panel.Body>
           </Panel>
         </MainPage.Body>
       </MainPage>
    );
  }
}
```

Not shorter but a lot more readable imho. However you can't just import jsx, you need to preprocess it to turn it into usable javascript. See the next tutorial for that.