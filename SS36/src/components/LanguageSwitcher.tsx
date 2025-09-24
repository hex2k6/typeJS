import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../redux/store";
import { setEnglish, setVietnamese } from "../redux/languageSlice";

export default function LanguageSwitcher() {
  const lang = useSelector((state: RootState) => state.language.lang);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div>
      <select
        value={lang}
        onChange={(e) =>
          e.target.value === "vi"
            ? dispatch(setVietnamese())
            : dispatch(setEnglish())
        }
      >
        <option value="vi">Vietnamese</option>
        <option value="en">English</option>
      </select>

      <h2>
        {lang === "vi" ? "Học viện Rikkei" : "Rikkei Academy"}
      </h2>
    </div>
  );
}
