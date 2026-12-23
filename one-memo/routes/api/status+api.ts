import { createAPIRoute } from 'one'

export const GET = createAPIRoute(() => Response.json({ ready: true }))
