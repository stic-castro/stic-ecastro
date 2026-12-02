'use client';
import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
export function ThemeToggle() { const { theme, setTheme } = useTheme(); const [ready,setReady]=useState(false); useEffect(()=>setReady(true),[]); if(!ready) return <button className="icon-btn" aria-label="Theme" type="button">◐</button>; const dark=theme==='dark'; return <button className="icon-btn" type="button" aria-label={dark?'Switch to light mode':'Switch to dark mode'} onClick={()=>setTheme(dark?'light':'dark')}>{dark?<Sun size={17}/>:<Moon size={17}/>}</button>; }
