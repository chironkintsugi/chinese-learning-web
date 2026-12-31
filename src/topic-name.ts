import type { Topic } from '@schinese/shared'
import { lang } from './i18n'

/** Topics of articles have a name in each language, so it is not looked up in zh.ts: show it with translate="no". */
export const nameOf = (t: Pick<Topic, 'nameVi' | 'nameZh'>) => (lang === 'zh' ? t.nameZh : t.nameVi)
