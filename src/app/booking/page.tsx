'use client'
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/redux/store';
import { addBooking } from '@/redux/features/bookSlice';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs, { Dayjs } from 'dayjs';

export default function BookingPage() {
    const dispatch = useDispatch<AppDispatch>();
    const [nameLastname, setNameLastname] = useState('');
    const [tel, setTel] = useState('');
    const [venue, setVenue] = useState('');
    const [bookDate, setBookDate] = useState<Dayjs | null>(null);
    const [success, setSuccess] = useState(false);

    const handleBooking = () => {
        if (!nameLastname || !tel || !venue || !bookDate) return;
        dispatch(addBooking({
            nameLastname,
            tel,
            venue,
            bookDate: bookDate.format('YYYY/MM/DD'),
        }));
        setNameLastname('');
        setTel('');
        setVenue('');
        setBookDate(null);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
    };

    return (
        <main className="min-h-screen bg-[#f5efe6] pl-20 pr-12 py-8">
            <h1 className="text-5xl font-bold text-black mb-8">Venue Booking</h1>

            {success && (
                <div className="max-w-lg mb-6 bg-green-100 border border-green-500 text-green-800 px-5 py-4 rounded-xl font-semibold">
                    Booking successful!
                </div>
            )}

            <div className="max-w-lg bg-white rounded-2xl shadow-xl p-10">
                <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                    <TextField
                        variant="standard"
                        name="Name-Lastname"
                        label="Name-Lastname"
                        fullWidth
                        value={nameLastname}
                        onChange={(e) => setNameLastname(e.target.value)}
                    />
                    <TextField
                        variant="standard"
                        name="Contact-Number"
                        label="Contact-Number"
                        fullWidth
                        value={tel}
                        onChange={(e) => setTel(e.target.value)}
                    />
                    <FormControl variant="standard" fullWidth>
                        <InputLabel htmlFor="venue">Venue</InputLabel>
                        <Select
                            id="venue"
                            label="Venue"
                            value={venue}
                            onChange={(e) => setVenue(e.target.value)}
                        >
                            <MenuItem value="Bloom">The Bloom Pavilion</MenuItem>
                            <MenuItem value="Spark">Spark Space</MenuItem>
                            <MenuItem value="GrandTable">The Grand Table</MenuItem>
                        </Select>
                    </FormControl>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                            label="Event Date"
                            value={bookDate}
                            onChange={(newVal) => setBookDate(newVal)}
                        />
                    </LocalizationProvider>
                    <button
                        name="Book Venue"
                        type="button"
                        onClick={handleBooking}
                        className="mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition-colors"
                    >
                        Book Venue
                    </button>
                </form>
            </div>
        </main>
    );
}
