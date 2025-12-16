import Header from '@/components/Header/Header';

export default function EmployerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <Header isLoggedIn={true} userRole="employer" userName="Acme Inc" />
            {children}
        </>
    );
}
