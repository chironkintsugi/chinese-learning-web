import { describe, expect, it } from 'vitest'
import { compare } from '../../src/speech'
import { isAnswer, matchInput, toneOf } from '../../src/words'

const sentence = { hanzi: '你好，西安女人是她的。', pinyin: ['nǐ', 'hǎo', 'xī', 'ān', 'nǚ', 'rén', 'shì', 'tā', 'de'], vi: '' }
/** "110… !text@position" for wrong input, "~text@position" for input still being typed. */
const run = (input: string) => {
  const r = matchInput(input, sentence)
  return r.hit.map(Number).join('') + r.extras.map((x) => (x.pending ? ' ~' : ' !') + x.text + '@' + x.at).join('')
}

describe('matchInput', () => {
  it.each([
    ['nihao', '110000000'],
    ['nǐ hǎo xī’ān', '111100000'],
    ['ni3hao3 nv', '110010000'],
    ['你好西安女人是他的', '111111111'], // 他 and 她 sound the same
    ['nihaoxiannürenshitade', '111111111'],
    ['NI Hao, xi', '111000000'],
    ['ren', '000001000'], // earlier characters may be skipped
    ['wo hao', '010000000 !wo@0'],
    ['ha', '000000000 ~ha@0'],
    ['zzz ', '000000000 !zzz@0'],
    ['nihaoxiang', '110000000 !xiang@2'], // "xiang" is not "xi" + "ang"
    ['ni haofd xian', '111100000 !fd@2'],
    ['', '000000000'],
  ])('%s', (input, want) => expect(run(input)).toBe(want))
})

describe('isAnswer', () => {
  const word = { id: '女儿', pinyin: "nǚ'ér" }
  it.each(['女儿', "nǚ'ér", 'nver', 'NV ER', 'nü er'])('accepts %s', (x) => expect(isAnswer(x, word)).toBe(true))
  it.each(['nuer', '女', ''])('rejects "%s"', (x) => expect(isAnswer(x, word)).toBe(false))
})

it('toneOf reads the tone mark', () => expect(['mā', 'má', 'mǎ', 'mà', 'ma', 'lǜ'].map(toneOf)).toEqual([1, 2, 3, 4, 5, 4]))

describe('compare', () => {
  it('scores missing characters', () => expect(compare('我喜欢唱歌', '我喜欢唱')).toEqual({ marks: [true, true, true, true, false], score: 80 }))
  it('ignores homophones and reads digits', () => expect(compare('她有十五个', '他有15个').score).toBe(100))
})
