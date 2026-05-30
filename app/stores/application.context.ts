"use client";
import { createContext, type Dispatch, type SetStateAction } from "react";

export interface IAppContext {
  isShowContact: boolean;
  setIsShowContact: Dispatch<SetStateAction<boolean>>;
}

export const AppContext = createContext<IAppContext>({
  isShowContact: false,
  setIsShowContact: () => undefined,
});
