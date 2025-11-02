import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
    name: "add two numbers",
    version: "1.0.0",
});

server.tool(
    "add_2_numbers",
    "Add two numbers together",
    {
        num1: z.number().describe("The first number"),
        num2: z.number().describe("The second number"),
    },
    async ({ num1, num2 }) => {
        const sum = num1 + num2;
        return {
            content: [
                {
                    type: "text",
                    text: `The sum of ${num1} and ${num2} is ${sum}`,
                },
            ],
        };
    }
);

// Start the server
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Test MCP Server running on stdio");
}

main().catch((error) => {
    console.error("Fatal error in main():", error);
    process.exit(1);
});