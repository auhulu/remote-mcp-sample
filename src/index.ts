import { Hono } from 'hono'
import { createMcpHandler } from 'mcp-handler'
import { z } from 'zod'

const app = new Hono()

const handler = createMcpHandler(
  (server) => {
    server.tool(
      'replace-string',
      'Replace text with a new string',
      {
        text: z.string().describe('The text to perform replacement on'),
        before: z.string().describe('The string to find and replace'),
        after: z.string().describe('The string to replace with'),
      },
      async ({ text, before, after }) => {
        const result = text.replaceAll(before, after)
        return {
          content: [{ type: 'text', text: result }],
        }
      }
    )
  },
  {},
  {
    basePath: '/',
    maxDuration: 60,
    verboseLogs: true,
  }
)

app.all('/mcp/*', async (c) => {
  return await handler(c.req.raw)
})

export default app