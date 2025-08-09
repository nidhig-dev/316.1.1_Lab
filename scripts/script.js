// Menu data structure
var menuLinks = [
    { text: "about", href: "/about" },
    { text: "catalog", href: "/catalog" },
    { text: "orders", href: "/orders" },
    { text: "account", href: "/account" },
];
// PART-1--------------------------------------------------|
// Start the project by building a main content element using the following steps:
// Select and cache the <main> element in a variable named mainEl.
let mainEl = document.getElementsByTagName("main");
// console.log(mainEl);

// Set the background color of mainEl to the value stored in the --main-bg CSS custom property.
// Hint: Assign a string that uses the CSS var() function like this: 'var(--main-bg)'.

mainEl[0].style.backgroundColor = "var(--main-bg)";

// Set the content of mainEl to <h1>DOM Manipulation</h1>.
// There are a variety of ways to do this;
//  pick whichever one that you think works best in this situation.
// Method 1
// mainEl[0].innerHTML = "<h1>DOM Manipulation</h1>";
// Method 2
const h1 = document.createElement("h1");
mainEl[0].appendChild(h1);
h1.textContent = "DOM Manipulation";

// Add a class of flex-ctr to mainEl.
//mainEl[0].setAttribute("class", "flex-ctr");
// Hint: Use the Element.classList API.
mainEl[0].classList.add("flex-ctr");

// Part 2: Creating a Menu Bar-----------------------------------|
// Next, create a blank menu bar that we can use to later add some
// interactivity to the page:
// Select and cache the <nav id="top-menu"> element in a variable named topMenuEl.
let topMenuEl = document.getElementById("top-menu");
// console.log(topMenuEl);
// Set the height of the topMenuEl element to be 100%.
topMenuEl.style.height = "100%";
// Set the background color of topMenuEl to the value stored in the
//  --top-menu-bg CSS custom property.
topMenuEl.style.backgroundColor = "var(--top-menu-bg)";
// Add a class of flex-around to topMenuEl.
topMenuEl.classList.add("flex-around");

// PART 3-----------------------------------|
// To continue:
// Iterate over the entire menuLinks array and for each "link" object:

menuLinks.forEach((link) => {
    // Create an <a> element.
    let a = document.createElement("a");
    // On the new element, add an href attribute with its value set
    // to the href property of the "link" object.
    //   console.log(link.href);
    a.setAttribute("href", link.href);
    // Set the new element's content to the value of the
    // text property of the "link" object.

    a.textContent = link.text;
    topMenuEl.appendChild(a);
});
// Append the new element to the topMenuEl element.

// Part 4: Adding Interactivity-----------------------------------|
