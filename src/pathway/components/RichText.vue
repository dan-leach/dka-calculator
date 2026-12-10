<script>
/**
 * Renders clinical content strings/blocks using the safe markup described in
 * lib/richText.js. Use `inline` for single-line text inside a span.
 */
import { h } from "vue";
import { renderBlocks, renderInline } from "../lib/richText.js";
import { usePathwayOptional } from "../lib/context.js";

export default {
  name: "RichText",
  props: {
    content: { type: [String, Array, Object, Number], default: null },
    inline: { type: Boolean, default: false },
    /** Turn web addresses, "page N" and "flow chart N" into links. */
    links: { type: Boolean, default: true },
  },
  setup(props) {
    const ctx = usePathwayOptional();
    const opts = () => ({ links: props.links, idPrefix: ctx?.idPrefix, lastPage: ctx?.pageCount });
    return () =>
      props.inline
        ? h("span", renderInline(props.content, opts()))
        : h("div", { class: "pw-rich" }, renderBlocks(props.content, opts()));
  },
};
</script>
