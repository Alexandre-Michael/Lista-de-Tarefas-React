import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store";
import { toggleTheme } from "../slices/themeSlice";

export default function ThemeToggle() {
  const dispatch = useDispatch<AppDispatch>();
  const mode = useSelector((state: RootState) => state.theme.mode);

  return (
    <button
      onClick={() => dispatch(toggleTheme())}
      className="border px-4 py-2 rounded-md"
    >
      Tema: {mode}
    </button>
  );
}