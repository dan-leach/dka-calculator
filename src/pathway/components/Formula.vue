<script>
/**
 * Renders a formula from content/formulae.js as HTML (no images, no MathML
 * dependency), in the maths style of the original equation images.
 */
import { h } from "vue";

function render(tokens) {
  return tokens.map((t) => {
    if (typeof t === "string") return h("span", { class: "op" }, t);
    if (t.v) return h("span", { class: "var" }, [t.v, t.sub ? h("sub", t.sub) : null]);
    if (t.n) return h("span", { class: "num" }, t.n);
    if (t.frac) {
      return h("span", { class: "frac" }, [
        h("span", { class: "num-part" }, render(t.frac[0])),
        h("span", { class: "den-part" }, render(t.frac[1])),
      ]);
    }
    if (t.paren) return h("span", { class: "paren" }, [h("span", { class: "br" }, "("), ...render(t.paren), h("span", { class: "br" }, ")")]);
    throw new Error(`Unknown formula token ${JSON.stringify(t)}`);
  });
}

export default {
  name: "Formula",
  props: { tokens: { type: Array, required: true } },
  setup(props) {
    return () => h("span", { class: "pw-formula", role: "math" }, render(props.tokens));
  },
};
</script>

<style scoped>
.pw-formula {
  display: inline-flex;
  align-items: center;
  gap: 0.25em;
  font-family: "Cambria Math", Cambria, "Times New Roman", serif;
  white-space: nowrap;
}
.pw-formula :deep(.var) {
  font-style: italic;
}
.pw-formula :deep(.var sub) {
  font-size: 0.72em;
  line-height: 0;
}
.pw-formula :deep(.op) {
  padding: 0 0.15em;
}
.pw-formula :deep(.paren) {
  display: inline-flex;
  align-items: center;
  gap: 0.2em;
}
.pw-formula :deep(.br) {
  font-size: 1.7em;
  font-weight: 200;
  line-height: 1;
}
.pw-formula :deep(.frac) {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  font-size: 0.78em;
  vertical-align: middle;
}
.pw-formula :deep(.num-part) {
  display: inline-flex;
  gap: 0.2em;
  padding: 0 0.2em 0.05em;
  border-bottom: 0.06em solid currentColor;
}
.pw-formula :deep(.den-part) {
  padding-top: 0.05em;
}
</style>
