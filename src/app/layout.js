import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          backgroundColor: "#f0f2f5",
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        }}
      >
        {/* NAVBAR */}
        <header
          style={{
            backgroundColor: "#ffffff",
            borderBottom: "1px solid #ddd",
            height: 56,
            display: "flex",
            alignItems: "center",
          }}
        >
          <div
            style={{
              maxWidth: 1000,
              margin: "0 auto",
              padding: "0 16px",
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* Logo */}
            <Link
              href="/"
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: "#1877f2",
                textDecoration: "none",
              }}
            >
              GridGaurd
            </Link>

            {/* Nav Links */}
            <nav style={{ display: "flex", gap: 20 }}>
              <Link
                href="/"
                style={{
                  textDecoration: "none",
                  color: "#050505",
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                Feed
              </Link>

              <Link
                href="/notifications"
                style={{
                  textDecoration: "none",
                  color: "#050505",
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                Notifications
              </Link>
            </nav>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main
          style={{
            maxWidth: 680,
            margin: "0 auto",
            padding: "24px 16px",
          }}
        >
          {children}
        </main>
      </body>
    </html>
  );
}