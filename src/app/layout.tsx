import type { PropsWithChildren, FC } from "react";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const RootLayout: FC<PropsWithChildren> = ({ children }) => (
  <>{children}</>
);

export default RootLayout;