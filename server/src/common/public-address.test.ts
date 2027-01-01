import { networkInterfaces } from 'node:os'
import { expect, it, vi } from 'vitest'
import { isPublicAddress } from './public-address.js'

vi.mock('node:os', async (original) => ({ ...await original<typeof import('node:os')>(), networkInterfaces: vi.fn(() => ({})) }))

it('refuses every kind of address that is not on the public internet', () => {
  const closed = [
    '0.0.0.0', '0.1.2.3', '10.0.0.1', '10.255.255.255', '100.64.0.1', '100.127.255.255', '127.0.0.1', '127.8.8.8', '169.254.169.254', '172.16.0.1', '172.31.255.255',
    '192.0.0.1', '192.0.2.1', '192.88.99.1', '192.168.1.1', '198.18.0.1', '198.19.255.255', '198.51.100.1', '203.0.113.1', '224.0.0.1', '239.1.1.1', '240.0.0.1', '255.255.255.255',
    '::', '::1', '::127.0.0.1', '::ffff:127.0.0.1', '::ffff:10.0.0.1', '::ffff:8.8.8.8', '64:ff9b::7f00:1', '64:ff9b:1::1', '100::1', 'fc00::1', 'fd12:3456::1', 'fe80::1', 'fe80::1%eth0', 'fec0::1', 'ff02::1',
    '2001::1', '2001:db8::1', '2002:7f00:1::', '2002:a00:1::1', '3fff::1',
    '', 'localhost', 'example.com', '127.1', '2130706433', '[::1]',
  ]
  expect(closed.filter(isPublicAddress)).toEqual([])
})

it('allows addresses of other computers on the internet, also next to the closed networks', () => {
  const open = ['8.8.8.8', '1.1.1.1', '9.255.255.255', '11.0.0.1', '100.63.255.255', '100.128.0.1', '172.15.0.1', '172.32.0.1', '192.167.1.1', '223.255.255.255', '2606:4700:4700::1111', '2400:3200::1', '2001:4860:4860::8888']
  expect(open.filter((a) => !isPublicAddress(a))).toEqual([])
})

it('refuses the public address of this computer, where other programs may listen', () => {
  const own = { family: 'IPv4', address: '8.8.4.4', netmask: '', mac: '', internal: false, cidr: null } as const
  vi.mocked(networkInterfaces).mockReturnValue({ eth0: [own] })
  expect([isPublicAddress('8.8.4.4'), isPublicAddress('8.8.8.8')]).toEqual([false, true])
})
