import { extractJsonPayload, parseLLMJsonContent } from '../src/utils/langGuard'

describe('extractJsonPayload / parseLLMJsonContent (#71)', () => {
  test('parses raw object', () => {
    expect(parseLLMJsonContent('{"result":[{"text":"hi"}]}')).toEqual({
      result: [{ text: 'hi' }],
    })
  })

  test('strips markdown fences', () => {
    const raw = '```json\n{"segments":[{"text":"a","voice":"en-US-JennyNeural"}]}\n```'
    expect(parseLLMJsonContent(raw)).toEqual({
      segments: [{ text: 'a', voice: 'en-US-JennyNeural' }],
    })
  })

  test('strips prose around JSON', () => {
    const raw = 'Here you go:\n{"result":[1,2,3]}\nThanks'
    expect(extractJsonPayload(raw)).toBe('{"result":[1,2,3]}')
    expect(parseLLMJsonContent(raw)).toEqual({ result: [1, 2, 3] })
  })
})
