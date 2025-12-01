'use client';

import { HiSearch } from 'react-icons/hi';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({ value, onChange, placeholder = 'جستجو...' }: SearchBarProps) {
  return (
    <div className="relative w-full max-w-md">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="
          w-full
          px-4 py-3 pr-12
          text-sm text-[#1e293b]
          placeholder:text-[#64748b]
          bg-[#E7EEFF]/30
          border border-[#64748b]/20
          rounded-2xl
          focus:outline-none
          focus:ring-2
          focus:ring-[#0b2d87]/20
          focus:border-[#0b2d87]
          hover:border-[#0b2d87]/40
          transition-all duration-300 ease-in-out
        "
      />
      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
        <HiSearch className="w-5 h-5 text-[#64748b]" />
      </div>
    </div>
  );
}


