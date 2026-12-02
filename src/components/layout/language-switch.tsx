'use client';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
export function LanguageSwitch(){const locale=useLocale();const pathname=usePathname();const router=useRouter();const next=locale==='es'?'en':'es';return <button className="select-btn" type="button" onClick={()=>router.replace(pathname,{locale:next})} aria-label="Change language">{locale.toUpperCase()} <span aria-hidden="true">⌄</span></button>;}
