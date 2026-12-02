import {NextIntlClientProvider,hasLocale} from 'next-intl';
import type {ReactNode} from 'react';
import {getMessages} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import {SiteShell} from '@/components/layout/site-shell';
import {DocumentLanguage} from '@/components/layout/document-language';
export function generateStaticParams(){return routing.locales.map(locale=>({locale}));}
export default async function LocaleLayout({children,params}:{children:ReactNode;params:Promise<{locale:string}>}){const {locale}=await params;if(!hasLocale(routing.locales,locale))notFound();const messages=await getMessages();return <NextIntlClientProvider messages={messages}><DocumentLanguage/><SiteShell>{children}</SiteShell></NextIntlClientProvider>}
