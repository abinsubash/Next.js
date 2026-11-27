export default function RootLayout({
    children
}:{
    children:React.ReactNode
}){
    return (
        <html lang="en">
            <body>
                <header>Header</header>
                {children}
                <footer>This is footer</footer>
            </body>
        </html>
    )
}