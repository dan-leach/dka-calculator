<script>
/**
 * Renders clinical content strings/blocks using the safe markup described in
 * lib/richText.js. Use `inline` for single-line text inside a span.
 */
import { h } from "vue";
import { renderBlocks, renderInline } from "../lib/richText.js";

export default {
  name: "RichText",
  props: {
    content: { type: [String, Array, Object, Number], default: null },
    inline: { type: Boolean, default: false },
  },
  setup(props) {
    return () =>
      props.inline
        ? h("span", renderInline(props.content))
        : h("div", { class: "pw-rich" }, renderBlocks(props.content));
  },
};
</script>
