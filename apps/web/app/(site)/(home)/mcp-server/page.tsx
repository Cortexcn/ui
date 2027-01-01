import type { Metadata } from "next";

import { McpExplainer } from "@/components/mcp/mcp-explainer";
import { McpFlow } from "@/components/mcp/mcp-flow";
import { McpHero } from "@/components/mcp/mcp-hero";
import { McpInstall } from "@/components/mcp/mcp-install";
import { McpPrompts } from "@/components/mcp/mcp-prompts";
import { JsonLd } from "@/components/seo/json-ld";
import { SENTIENT_STYLESHEET } from "@/components/ui-home/fonts";
import { breadcrumbJsonLd, HOME_CRUMB, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "MCP server for shadcn/ui: Claude Code and Cursor",
  description:
    "Connect Claude Code, Cursor, or VS Code to the free Cortexcn MCP server. It searches, reads, and installs shadcn/ui components and blocks for you.",
  path: "/mcp-server",
  image: { title: "The Cortexcn MCP server", section: "MCP" },
});

/**
 * The MCP server's own page: what MCP is, how the server helps, and setup
 * for each AI client. Every "MCP server" link on the site lands here; the
 * docs page under /docs/integration/mcp stays the full reference.
 */
export default function McpServerPage() {
  return (
    <main className="flex flex-1 flex-col">
      <link href={SENTIENT_STYLESHEET} precedence="default" rel="stylesheet" />
      <JsonLd
        data={breadcrumbJsonLd([
          HOME_CRUMB,
          { name: "MCP server", path: "/mcp-server" },
        ])}
      />
      <McpHero />
      <McpFlow />
      <McpExplainer />
      <McpInstall />
      <McpPrompts />
    </main>
  );
}
