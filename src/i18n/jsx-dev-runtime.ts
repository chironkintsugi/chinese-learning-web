import * as R from 'react/jsx-dev-runtime'
import { translate } from './translate'

export const Fragment = R.Fragment
const dev = R.jsxDEV as (type: unknown, props: unknown, ...rest: unknown[]) => unknown
export const jsxDEV = (type: unknown, props: unknown, ...rest: unknown[]) => dev(type, translate(type, props), ...rest)
