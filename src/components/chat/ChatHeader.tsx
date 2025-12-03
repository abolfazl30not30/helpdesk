'use client';

export default function ChatHeader() {
  return (
    <div className="lg:hidden flex items-center justify-center p-3 border-b border-white/20 bg-white/30 backdrop-blur-sm">
      {/* Title - Only visible on mobile */}
      <h1 className="text-sm font-medium text-[#1e293b]">گفتگو با دستیار</h1>
    </div>
  );
}
