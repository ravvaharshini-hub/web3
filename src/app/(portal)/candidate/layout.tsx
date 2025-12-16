import Header from '@/components/Header/Header';

export default function CandidateLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <Header isLoggedIn={true} userRole="candidate" userName="John Doe" />
            {children}
        </>
    );
}
