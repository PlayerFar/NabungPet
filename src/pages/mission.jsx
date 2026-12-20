/*Mission page*/
import React from 'react';

export default function Mission() {
    return (
        <>
            <h1 className="text-3xl font-bold underline italic">Today Mission</h1>
            <div className='bg-blue-50 px-2 py-2'>
                <ul>
                    <form className='block'>
                      <li>Catat Pemasukan & Pengeluaran Hari ini</li>
                      <label>Yuk Catat!</label><br />
                      <textarea class="bg-gray-100 py-2 px-3 sm:py-3 sm:px-4 block w-full bg-surface border-transparent rounded-lg sm:text-sm text-foreground placeholder:text-muted-foreground-1 focus:bg-layer focus:border-primary-focus focus:ring-primary-bg-gray-100 focus disabled:opacity-50 disabled:pointer-events-none [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb" rows="3" placeholder="This is a textarea placeholder"></textarea>
                      <li>Ceritakan Kondisi Finansialmu Hari ini</li>
                      <label>Yuk Catat!</label><br />
                      <textarea class="bg-gray-100 py-2 px-3 sm:py-3 sm:px-4 block w-full bg-surface border-transparent rounded-lg sm:text-sm text-foreground placeholder:text-muted-foreground-1 focus:bg-layer focus:border-primary-focus focus:ring-primary-bg-gray-100 focus disabled:opacity-50 disabled:pointer-events-none [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb" rows="3" placeholder="This is a textarea placeholder"></textarea>
                      <li>Yuk Kita Belajar Ilmu Finansial Baru</li>
                      <label>Yuk Catat!</label><br />
                      <textarea class="bg-gray-100 py-2 px-3 sm:py-3 sm:px-4 block w-full bg-surface border-transparent rounded-lg sm:text-sm text-foreground placeholder:text-muted-foreground-1 focus:bg-layer focus:border-primary-focus focus:ring-primary-bg-gray-100 focus disabled:opacity-50 disabled:pointer-events-none [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-none [&::-webkit-scrollbar-track]:bg-scrollbar-track [&::-webkit-scrollbar-thumb]:bg-scrollbar-thumb" rows="3" placeholder="This is a textarea placeholder"></textarea>
                    </form>
                </ul>
            </div>

        </>
    );
}