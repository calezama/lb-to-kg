import { convert, parseInput } from "./convert.js";

const $ = (id) => document.getElementById(id);
const lb = $("lb");
const kg = $("kg");
const digits = $("digits");
const error = $("error");
const copyBtn = $("copy");

let lastEdited = "lb";

function update(from) {
  lastEdited = from;
  const src = from === "lb" ? lb : kg;
  const dst = from === "lb" ? kg : lb;
  const raw = src.value;

  if (raw.trim() === "") {
    dst.value = "";
    setError("");
    return;
  }
  if (parseInput(raw) === null) {
    dst.value = "";
    setError("Please enter a number.");
    return;
  }
  setError("");
  dst.value = convert(raw, from, Number(digits.value));
}

function setError(msg) {
  error.textContent = msg;
  lb.classList.toggle("invalid", !!msg && lastEdited === "lb");
  kg.classList.toggle("invalid", !!msg && lastEdited === "kg");
}

lb.addEventListener("input", () => update("lb"));
kg.addEventListener("input", () => update("kg"));
digits.addEventListener("change", () => update(lastEdited));

$("swap").addEventListener("click", () => {
  // Move the kg value into lb and convert from there.
  const v = kg.value;
  lb.value = v;
  update("lb");
  lb.focus();
});

document.querySelectorAll("[data-lb]").forEach((btn) =>
  btn.addEventListener("click", () => {
    lb.value = btn.dataset.lb;
    update("lb");
  })
);

copyBtn.addEventListener("click", async () => {
  const out = lastEdited === "lb" ? `${kg.value} kg` : `${lb.value} lb`;
  if (out.trim().length <= 3) return;
  try {
    await navigator.clipboard.writeText(out);
    copyBtn.textContent = "Copied!";
  } catch {
    copyBtn.textContent = "Copy failed";
  }
  setTimeout(() => (copyBtn.textContent = "Copy result"), 1200);
});
