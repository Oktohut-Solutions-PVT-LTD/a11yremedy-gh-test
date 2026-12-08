import type { Metadata } from "next";
import LabNote from "../components/LabNote";

export const metadata: Metadata = { title: "Lab: Checkout" };

// Planted: CSS order swaps two steps; spaced-out letters; "green button on
// the right"; a Malayalam paragraph with no lang; lang="english"; a meta
// refresh after 300 s; billing and shipping asked separately; "Place order"
// (disabled, so nothing is ever sent). Expected: 1.3.2 fail, 1.3.3 needs a
// person, 2.2.1 fail, 3.1.2 fail, 3.3.4 and 3.3.7 need a person.
export default function LabCheckout() {
  return (
    <div>
      {/* React 19 puts this in the document head. */}
      <meta httpEquiv="refresh" content="300; url=/" />
      <LabNote />
      <h1>W E L C O M E</h1>
      <div id="steps" style={{ display: "flex" }}>
        <p style={{ order: 2 }}>First, choose your bread from the list of loaves.</p>
        <p style={{ order: 1 }}>Then pay at the counter when you collect your order.</p>
      </div>
      <p>Click the green button on the right to continue with your order.</p>
      <p id="welcome">ഞങ്ങളുടെ ബേക്കറിയിലേക്ക് സ്വാഗതം, ഇന്ന് തന്നെ വരൂ</p>
      <p lang="english">This paragraph has a language name, not a language code.</p>
      <p>Your session will expire in 5 minutes.</p>
      <form id="checkout" action="/lab-checkout" method="post">
        <fieldset>
          <legend>Billing address</legend>
          <label>
            Street <input name="billing_address_1" autoComplete="billing address-line1" />
          </label>
          <label>
            Town <input name="billing_city" autoComplete="billing address-level2" />
          </label>
        </fieldset>
        <fieldset>
          <legend>Shipping address</legend>
          <label>
            Street <input name="shipping_address_1" autoComplete="shipping address-line1" />
          </label>
          <label>
            Town <input name="shipping_city" autoComplete="shipping address-level2" />
          </label>
        </fieldset>
        <button type="submit" disabled>
          Place order
        </button>
      </form>
    </div>
  );
}
