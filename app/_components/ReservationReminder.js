// ReservationReminder.js
"use client"

import { XMarkIcon } from '@heroicons/react/24/solid';
import { format } from 'date-fns';
import { useReservation } from './ReservationContext';

function ReservationReminder() {
  const {range, resetRange} = useReservation();

  if (!range.from || !range.to) return null;

  return (
    <div className='fixed bottom-4 left-4 right-4 sm:bottom-6 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:max-w-2xl py-4 px-4 sm:py-5 sm:px-8 rounded-2xl sm:rounded-full bg-accent-500 text-primary-800 text-sm sm:text-base font-semibold shadow-xl shadow-slate-900 flex gap-3 sm:gap-8 items-center justify-between'>
      <p className="flex-1">
        <span className="hidden sm:inline">👋</span> 
        <span className="block sm:inline">Don&apos;t forget to reserve your dates</span>
        <br className="hidden sm:block" />
        <span className="text-xs sm:text-sm block mt-1 sm:mt-0 sm:inline">
          {' '}from {format(new Date(range.from), 'MMM dd yyyy')} to{' '}
          {format(new Date(range.to), 'MMM dd yyyy')}
        </span>
      </p>
      <button 
        className='rounded-full p-1 hover:bg-accent-600 transition-all flex-shrink-0' 
        onClick={resetRange}
        aria-label="Close reminder"
      >
        <XMarkIcon className='h-5 w-5' />
      </button>
    </div>
  );
}

export default ReservationReminder;