import type { Finding } from "@/components/route-notes";

/**
 * Shared by the two reasoning routes — both pages describe the same card and
 * both leave the backend out.
 */
export const REASONING_FINDINGS: Finding[] = [
  {
    title: "Neither page says what the agent has to do",
    tone: "warn",
    body: (
      <>
        <p>
          Both pages say the card appears &quot;automatically&quot; if &quot;your
          model emits reasoning tokens&quot; and stop there. With a Deep Agent it
          does not, until the model is built by hand:{" "}
          <code>new ChatOpenAI(&#123; useResponsesApi: true, reasoning: &#123;
          effort, summary: &quot;auto&quot; &#125; &#125;)</code>. OpenAI returns a
          reasoning <em>summary</em> only when asked, and only on the Responses
          API.
        </p>
        <p className="mt-2">
          The model the pages name, <code>o4-mini</code>, is listed in{" "}
          <code>/v1/models</code> for the key this was verified with and refuses
          every call (&quot;does not exist or you do not have access&quot;), as
          does <code>o3-mini</code>. <code>gpt-5-mini</code> works. At{" "}
          <code>effort: &quot;low&quot;</code> on a short prompt it often returns
          a reasoning item with zero summary parts, which renders as no card.
        </p>
      </>
    ),
  },
  {
    title: "Reasoning cards duplicate and land after the answer",
    tone: "warn",
    body: (
      <>
        <p>
          One turn with one reasoning block rendered <strong>five</strong>{" "}
          collapsed &quot;Thought for a few seconds&quot; cards, all{" "}
          <em>below</em> the reply. The page promises one card that expands
          while the model thinks and collapses to &quot;Thought for X
          seconds&quot; after.
        </p>
        <p className="mt-2">
          Cause, from the AG-UI stream: the streamed{" "}
          <code>REASONING_MESSAGE_START</code> events carry random UUIDs
          (sometimes two per block), while the final{" "}
          <code>MESSAGES_SNAPSHOT</code> carries the same reasoning under{" "}
          <code>resp_…-reasoning-0</code>. The ids never match, so the client
          has no way to merge them. With the custom <code>ReasoningBlock</code>{" "}
          the run showed two banners — one per summary part, distinct text — so
          the duplication is clearest on the default card, but the custom one
          also renders below the reply rather than before it.
        </p>
      </>
    ),
  },
  {
    title: "Demo slugs and helper hooks are undefined",
    body: (
      <p>
        <code>reasoning-default</code> / <code>reasoning-custom</code> are
        gallery slugs, and <code>useReasoningDefaultSuggestions</code> /{" "}
        <code>useReasoningCustomSuggestions</code> are never shown.
      </p>
    ),
  },
];
