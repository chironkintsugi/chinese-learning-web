import { BlockList, isIPv4, isIPv6 } from 'node:net'
import { networkInterfaces } from 'node:os'

/** Networks that are not part of the public internet, from the registries of IANA for special addresses. */
const NOT_PUBLIC_V4 = [
  '0.0.0.0/8', '10.0.0.0/8', '100.64.0.0/10', '127.0.0.0/8', '169.254.0.0/16', '172.16.0.0/12', '192.0.0.0/24', '192.0.2.0/24', '192.88.99.0/24',
  '192.168.0.0/16', '198.18.0.0/15', '198.51.100.0/24', '203.0.113.0/24', '224.0.0.0/4', '240.0.0.0/4',
]
/** All public addresses lie in the first one, except for those below it, some of which carry an IPv4 address inside. */
const PUBLIC_V6 = '2000::/3'
const NOT_PUBLIC_V6 = ['2001::/23', '2001:db8::/32', '2002::/16', '3fff::/20']

const listOf = (networks: string[], type: 'ipv4' | 'ipv6') => {
  const list = new BlockList()
  for (const network of networks) {
    const [address, prefix] = network.split('/')
    list.addSubnet(address, Number(prefix), type)
  }
  return list
}
const closedV4 = listOf(NOT_PUBLIC_V4, 'ipv4')
const openV6 = listOf([PUBLIC_V6], 'ipv6')
const closedV6 = listOf(NOT_PUBLIC_V6, 'ipv6')

/** Whether an IP address belongs to another computer on the internet: not to this one, its network or its provider. */
export function isPublicAddress(address: string) {
  const isPublic = isIPv4(address) ? !closedV4.check(address, 'ipv4') : isIPv6(address) && openV6.check(address, 'ipv6') && !closedV6.check(address, 'ipv6')
  return isPublic && !Object.values(networkInterfaces()).flat().some((own) => own?.address === address)
}
