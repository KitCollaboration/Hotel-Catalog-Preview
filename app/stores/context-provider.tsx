"use client";
import { useState } from "react";

import { AppContext, IAppContext } from "./application.context";

export default function WebContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isShowContact, setIsShowContact] = useState<boolean>(false);

  const state: IAppContext = {
    isShowContact,
    setIsShowContact,
  };
  return (
    <>
      <AppContext.Provider value={state}>{children}</AppContext.Provider>
    </>
  );
}
