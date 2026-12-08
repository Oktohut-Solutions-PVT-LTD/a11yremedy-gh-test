import type { Metadata } from "next";
import LabNote from "../components/LabNote";
import ShopBehaviour from "./ShopBehaviour";

export const metadata: Metadata = { title: "Lab: Shop" };

// Planted: single-key shortcuts s and ?; "Offers" goes to the home page on
// focus; the sort select submits on change; a checkbox opens a new window.
// Expected: 2.1.4, 3.2.1, 3.2.2 fail.
export default function LabShop() {
  return (
    <div>
      <LabNote />
      <p>
        <a id="promo" href="#promo-box">
          Offers
        </a>
      </p>
      <h1>Shop</h1>
      <form role="search" action="/lab-shop">
        <label htmlFor="q">Search</label> <input id="q" name="q" />
      </form>
      <form id="sorting" action="/lab-shop" method="get">
        <label htmlFor="sort">Sort by</label>
        <select id="sort" name="orderby" defaultValue="new">
          <option value="new">Newest</option>
          <option value="price">Price</option>
        </select>
      </form>
      <label>
        <input id="news" type="checkbox" /> Show the news in a new window
      </label>
      <div id="help" role="dialog" hidden>
        Keyboard help
      </div>
      <ShopBehaviour />
    </div>
  );
}
