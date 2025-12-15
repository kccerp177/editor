import { useEffect, useState } from 'react';

/**
 * 입력값을 지연시켜 반환하는 커스텀 훅
 * 자동완성 검색에서 불필요한 API 호출을 줄이는데 사용
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
