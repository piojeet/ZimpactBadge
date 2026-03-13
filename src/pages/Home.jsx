import React, { useState } from 'react'
import ZimpactBadge from '../components/ZimpactBadge'

function Home() {
    const [serial, setSerial] = useState("ZCAS85DBHR20250214");
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-background p-8">
      
      <ZimpactBadge serialNumber={serial} />

      <div className="w-full max-w-xs">
        <label className="mb-2 block text-sm font-medium text-muted-foreground text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          Serial Number
        </label>

        <input
          type="text"
          value={serial}
          onChange={(e) => setSerial(e.target.value)}
          placeholder="Enter serial number"
          className="font-mono flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
        />
      </div>

    </div>
  )
}

export default Home