"use client";

import _ from "lodash";
import { useMemo, useState } from "react";

export function ContactForm() {
  const [email, setEmail] = useState("");
  const [valid, setValid] = useState(true);
  const check = useMemo(() => _.debounce((v: string) => setValid(/.+@.+\..+/.test(v)), 300), []);
  return (
    <section className="section contact">
      <h2>Get in touch</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <input placeholder="Your name" />
        <input
          placeholder="Email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            check(e.target.value);
          }}
        />
        {!valid && <span className="error">Please enter a valid email address.</span>}
        <textarea placeholder="Tell us about your site" rows={4} />
        <button type="submit" className="btn">Send</button>
      </form>
    </section>
  );
}
