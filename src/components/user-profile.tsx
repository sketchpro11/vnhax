
'use client';

import { ChevronLeft } from 'lucide-react';
import Image from 'next/image';

export function UserProfile() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Image
          src="https://i.pravatar.cc/40?img=3"
          width={40}
          height={40}
          alt="User avatar"
          className="rounded-full"
        />
        <div>
          <p className="text-sm text-neutral-400">Hello 👋</p>
          <p className="font-bold text-white">VNHAX</p>
        </div>
      </div>
      <button className="p-2 rounded-full bg-blue-600/20 hover:bg-blue-600/40 text-blue-400">
        <ChevronLeft className="w-5 h-5" />
      </button>
    </div>
  );
}
