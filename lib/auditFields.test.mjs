/** Free audit field checks. Run with `npm test`. */
import { test } from "node:test";
import assert from "node:assert/strict";

import { checkSite, suggestEmail } from "./auditFields.ts";

test("real websites pass", () => {
  for (const site of ["example.com", "www.example.co.uk", "https://shop.example.com/about", "http://example.rs", "example.com/@anna", "mybox.com", "xn--e1afmkfd.xn--p1ai"]) {
    assert.ok("url" in checkSite(site), site);
  }
});

test("what isn't a website is named", () => {
  const cases = {
    "anna@gmail.com": "email",
    "mailto:anna@example.com": "email",
    "instagram.com/annastudio": "social",
    "https://www.instagram.com/annastudio/": "social",
    "m.facebook.com/anna": "social",
    "x.com/anna": "social",
    "": "invalid",
    test: "invalid",
    "test.": "invalid",
    "my site.com": "invalid",
    "1.2.3.4": "invalid",
  };
  for (const [typed, problem] of Object.entries(cases)) assert.deepEqual(checkSite(typed), { problem }, typed);
});

test("email slips get a suggestion", () => {
  const cases = {
    "anna@gmial.com": "anna@gmail.com",
    "anna@gmail.con": "anna@gmail.com",
    "anna@gmail.co": "anna@gmail.com",
    "Anna@gmal.com": "Anna@gmail.com",
    "anna@hotmial.com": "anna@hotmail.com",
    "anna@outlok.com": "anna@outlook.com",
  };
  for (const [typed, fixed] of Object.entries(cases)) assert.equal(suggestEmail(typed), fixed);
});

test("correct emails are left alone", () => {
  for (const email of ["anna@gmail.com", "anna@mail.com", "anna@email.com", "anna@ymail.com", "anna@example.com", "anna@hotmail.co.uk", "anna", "@gmail.com"]) {
    assert.equal(suggestEmail(email), null, email);
  }
});
