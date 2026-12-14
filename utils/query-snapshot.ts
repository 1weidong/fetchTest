export interface QuerySnapshot<T> {
  identity: string
  result: T
}

export function getMatchingResult<T>(
  snapshot: QuerySnapshot<T> | null | undefined,
  identity: string,
): T | undefined {
  if (snapshot?.identity !== identity) {
    return undefined
  }

  return snapshot.result
}