import * as R from 'react/jsx-runtime'
import { translate } from './translate'

export const Fragment = R.Fragment
export const jsx: typeof R.jsx = (type, props, key) => R.jsx(type, translate(type, props) as any, key)
export const jsxs: typeof R.jsxs = (type, props, key) => R.jsxs(type, translate(type, props) as any, key)
