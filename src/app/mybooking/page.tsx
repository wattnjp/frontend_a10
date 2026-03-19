import BookingList from '@/components/BookingList';

export default function MyBookingPage() {
    return (
        <main className="min-h-screen px-12 py-8">
            <h1 className="text-4xl font-bold text-black mb-8 text-center">My Booking</h1>
            <BookingList />
        </main>
    );
}
