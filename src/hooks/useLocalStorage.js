import { useCallback, useState } from "react";
import { readStorage, writeStorage } from "../utils/storage.js";

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStorage(key, initialValue));

  const updateValue = useCallback(
    (nextValue) => {
      const resolvedValue =
        typeof nextValue === "function" ? nextValue(value) : nextValue;
      setValue(resolvedValue);
      writeStorage(key, resolvedValue);
    },
    [key, value],
  );

  return [value, updateValue];
}
