"use client";

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import "antd/dist/reset.css";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [username, setUsername] = useState<string | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("username");
    console.log("User from localStorage:", user);
    setUsername(user);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("expire_at");
    localStorage.removeItem("username");
    setUsername(null);
    router.push("/");
  };

  return (
    <html lang="en">
      <body>
        <nav className="navbar navbar-expand navbar-light bg-white shadow-sm">
          <div className="container">
            <Link className="navbar-brand text-primary fw-bold" href="/">
              COXG
            </Link>
            <div className="navbar-collapse">
              <ul className="navbar-nav ms-auto align-items-center" key={username || ''}>
                {username && (
                  <>
                    <li className="nav-item dropdown">
                      <button
                        className="nav-link dropdown-toggle btn btn-link"
                        type="button"
                        onClick={() => setShowDropdown(!showDropdown)}
                        style={{ textDecoration: "none", color: "inherit" }}
                      >
                        {username}
                      </button>
                      {showDropdown && (
                        <ul className="dropdown-menu dropdown-menu-end show" style={{ display: "block" }}>
                          <li>
                            <button
                              className="dropdown-item btn btn-link"
                              onClick={handleLogout}
                              style={{ textAlign: "left", border: "none", background: "none", color: "inherit", width: "100%" }}
                            >
                              Đăng xuất
                            </button>
                          </li>
                        </ul>
                      )}
                    </li>
                  </>)}
              </ul>
            </div>
          </div>
        </nav>
        {children}
        <footer></footer>
      </body>
    </html>
  );
}
