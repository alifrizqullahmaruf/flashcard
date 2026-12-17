import { afterEach, describe, expect, it, vi } from 'vitest'
import { GET } from '@/app/sw.js/route'

afterEach(() => vi.unstubAllEnvs())

describe('Klar service worker', () => {
  it('retires an old registration without intercepting development requests', async () => {
    vi.stubEnv('NODE_ENV', 'development')
    const response = GET()
    const worker = await response.text()

    expect(response.headers.get('Cache-Control')).toContain('no-store')
    expect(worker).toContain('self.skipWaiting()')
    expect(worker).toContain('self.registration.unregister()')
    expect(worker).not.toContain("addEventListener('fetch'")
  })

  it('serves the offline worker in production', async () => {
    vi.stubEnv('NODE_ENV', 'production')
    const worker = await GET().text()

    expect(worker).toContain("addEventListener('fetch'")
    expect(worker).toContain('klar-static')
    expect(worker).not.toContain('self.registration.unregister()')
  })
})
