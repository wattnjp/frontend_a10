'use client'
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/redux/store';
import { removeBooking } from '@/redux/features/bookSlice';

export default function BookingList() {
    const dispatch = useDispatch<AppDispatch>();
    const bookItems = useSelector((state: RootState) => state.bookSlice.bookItems);

    if (bookItems.length === 0) {
        return (
            <div className="text-center text-black text-xl mt-10">
                No Venue Booking
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4 max-w-2xl">
            {bookItems.map((item, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-md p-6 flex justify-between items-start">
                    <div className="flex flex-col gap-1">
                        <p className="text-black font-semibold text-lg">{item.nameLastname}</p>
                        <p className="text-black">Tel: {item.tel}</p>
                        <p className="text-black">Venue: {item.venue}</p>
                        <p className="text-black">Date: {item.bookDate}</p>
                    </div>
                    <button
                        onClick={() => dispatch(removeBooking(item))}
                        className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors ml-4 shrink-0"
                    >
                        Cancel
                    </button>
                </div>
            ))}
        </div>
    );
}
