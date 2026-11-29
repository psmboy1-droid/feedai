// lib/safe-json.ts
// 502/520 HTML 오류 페이지 응답 시 JSON.parse 예외 노출을 방지하는 안전 파서

const FALLBACK_ERROR = '서버 응답이 일시적으로 불안정합니다. 잠시 후 다시 시도해 주세요.';

export async function parseJsonSafe<T = Record<string, any>>(
  res: Response,
): Promise<T & { ok?: boolean; error?: string }> {
  let text = '';
  try {
    text = await res.text();
  } catch {
    return { ok: false, error: FALLBACK_ERROR } as T & { ok: boolean; error: string };
  }

  if (!text || text.trimStart().startsWith('<')) {
    return { ok: false, error: FALLBACK_ERROR } as T & { ok: boolean; error: string };
  }

  try {
    return JSON.parse(text) as T & { ok?: boolean; error?: string };
  } catch {
    return { ok: false, error: FALLBACK_ERROR } as T & { ok: boolean; error: string };
  }
}

