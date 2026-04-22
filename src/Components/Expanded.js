import Component from "./Component.js";

export default function Expanded(title, description) {
  const expanded = Component({
    type: "details",
    textContent: description,
  });

  const summary = Component({
    type: "summary",
    textContent: title,
  });
  expanded.append(summary);

  return expanded;
}
