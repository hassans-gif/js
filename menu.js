// Font
const allItems = document.querySelectorAll("*");
allItems.forEach((item) => {
  item.style.cssText = "font-family: Arial; margin: 0; padding: 0";
});
// Header
let header = document.createElement("header");
header.className = "website-head";
header.style.cssText =
  "display: flex; padding: 20px; background-color: rgb(255, 255, 255);justify-content: space-between;align-items: center;";

// Logo
let Logo = document.createElement("div");
let LogoText = document.createTextNode("Elzero");
Logo.style.cssText = "color:#3CB371;font-weight: bold;font-size: 30px;";
Logo.appendChild(LogoText);

// Menu
let Menu = document.createElement("ul");
Menu.style.cssText = "display:flex;list-style-type:none;padding:0px;margin:0px";

// li 1
let li_1 = document.createElement("li");
let liText_1 = document.createTextNode("Home");
li_1.style.cssText = "margin-right:30px;";
li_1.appendChild(liText_1);
// li 2
let li_2 = document.createElement("a");
let liText_2 = document.createTextNode("About");
li_2.style.cssText = "margin-right:30px";
li_2.appendChild(liText_2);

// li 3
let li_3 = document.createElement("a");
let liText_3 = document.createTextNode("Service");
li_3.style.cssText = "margin-right:30px";
li_3.appendChild(liText_3);

// li 4
let li_4 = document.createElement("a");
let liText_4 = document.createTextNode("Contact");
li_4.style.cssText = "margin-right:30px";
li_4.appendChild(liText_4);

Menu.append(li_1);
Menu.append(li_2);
Menu.append(li_3);
Menu.append(li_4);

header.append(Logo);
header.append(Menu);
document.body.append(header);

//content
let content = document.createElement("div");
content.style.cssText =
  "background-color:#eeeeee;display:flex;flex-wrap:wrap;justify-content:center;gap: 20px;;box-sizing: border-box;padding:10px;";

// Product
for (let i = 1; i < 16; i++) {
  let product = document.createElement("div");
  product.style.cssText =
    "padding:20px; color:black;border-radius: 1em;background-color:white;margin-top:8px;width: calc((100% - 200px) / 3);text-align:center;";

  let span = document.createElement("span");
  let spanText = document.createTextNode(`${i}`);
  span.style.cssText = "color:black;font-size:30px";
  span.appendChild(spanText);

  let pargh = document.createElement("p");
  let parghText = document.createTextNode(`Product`);
  pargh.style.cssText = "color:grey;";
  pargh.appendChild(parghText);

  product.appendChild(span);
  product.appendChild(pargh);
  content.appendChild(product);
}
document.body.appendChild(content);

// Footer
let Footer = document.createElement("footer");
let FooterText = document.createTextNode("Copyright 2021");
Footer.append(FooterText);
Footer.style.cssText =
  "text-align: center; font-size: 1.5rem; color: white; background-color: #126c51; padding: 16px";
document.body.appendChild(Footer);
