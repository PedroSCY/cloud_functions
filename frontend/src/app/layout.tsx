import "./globals.css";

export const metadata = {
    title: "Cloud Functions",
    description: "Testes de Cloud Functions",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body
                className={`
    flex min-h-screen flex-col items-center 
    justify-between p-24 gap-8
    bg-gray-200 `}
            >
                {children}
            </body>
        </html>
    );
}
